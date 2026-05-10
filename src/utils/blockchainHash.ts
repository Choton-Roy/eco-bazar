import { ITraceStep } from "@/types/product.types";

export interface StepInput {
  step: ITraceStep["step"];
  timestamp: Date;
  location: string;
  handledBy: string;
  notes?: string;
}

function sha256Sync(data: string): string {
  const crypto = require("crypto");
  return crypto.createHash("sha256").update(data).digest("hex");
}

export function hashStepSync(stepData: StepInput, previousHash: string): string {
  const payload = JSON.stringify({ ...stepData, previousHash });
  return sha256Sync(payload);
}

export function generateTraceChain(
  productId: string,
  origin: string,
  farmName: string
): ITraceStep[] {
  const GENESIS = "0".repeat(64);
  const now = Date.now();

  const rawSteps: StepInput[] = [
    {
      step: "Harvesting",
      timestamp: new Date(now - 4 * 86_400_000),
      location: `${origin} Farm — ${farmName}`,
      handledBy: farmName,
      notes: `Product ID: ${productId}. Harvested at 6 AM.`,
    },
    {
      step: "Quality Check",
      timestamp: new Date(now - 3 * 86_400_000),
      location: `${origin} QC Lab`,
      handledBy: "QC Officer — Bangladesh Agri Bureau",
      notes: "Pesticide residue test: PASS. Grade: A",
    },
    {
      step: "Packaging",
      timestamp: new Date(now - 2 * 86_400_000),
      location: `${origin} Packaging Center`,
      handledBy: "Eco-Pack Unit",
      notes: "100% biodegradable packaging.",
    },
    {
      step: "Dispatch",
      timestamp: new Date(now - 1 * 86_400_000),
      location: "Dhaka Distribution Hub",
      handledBy: "Eco-Bazar Logistics",
      notes: "Cold-chain maintained at 4°C.",
    },
  ];

  const chain: ITraceStep[] = [];
  let previousHash = GENESIS;

  for (const s of rawSteps) {
    const hash = hashStepSync(s, previousHash);
    chain.push({ ...s, hash, previousHash });
    previousHash = hash;
  }

  return chain;
}

export function verifyChain(chain: ITraceStep[]): {
  isValid: boolean;
  brokenAtIndex: number | null;
  report: string[];
} {
  const report: string[] = [];
  let brokenAtIndex: number | null = null;

  for (let i = 0; i < chain.length; i++) {
    const step = chain[i];
    const expectedPrevHash = i === 0 ? "0".repeat(64) : chain[i - 1].hash;
    const recomputed = hashStepSync(
      {
        step: step.step,
        timestamp: step.timestamp,
        location: step.location,
        handledBy: step.handledBy,
        notes: step.notes,
      },
      step.previousHash
    );

    const isValid = step.previousHash === expectedPrevHash && step.hash === recomputed;
    if (!isValid && brokenAtIndex === null) brokenAtIndex = i;

    report.push(
      `[${isValid ? "✅ VALID" : "❌ TAMPERED"}] Step ${i + 1}: ${step.step} | Hash: ${step.hash.slice(0, 12)}...`
    );
  }

  return { isValid: brokenAtIndex === null, brokenAtIndex, report };
}