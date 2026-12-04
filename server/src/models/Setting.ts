import { Schema, model } from "mongoose";

/**
 * Key/value settings. Keys used:
 *  currentWeek (unused by ANANSE, kept for the API), phases (PH), due (DUE), milestones (MILES),
 *  modelsTable (MODELS), gitTargets (GT)
 */
export interface ISetting {
  key: string;
  value: unknown;
}

const settingSchema = new Schema<ISetting>(
  { key: { type: String, required: true, unique: true }, value: { type: Schema.Types.Mixed, required: true } },
  { timestamps: true }
);

export const Setting = model<ISetting>("Setting", settingSchema);
