import mongoose, { Schema, model } from "mongoose";

const DesignSchema = new Schema(
  {
    designName: { type: String, required: true },
    assetType: { type: String, required: true },
    location: { type: String, required: true },
    amount: { type: Number, required: true },
    agent: { type: Schema.Types.ObjectId, ref: "users", required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    nextReminderDate: { type: Date, required: true },
    status: { type: String, default: "active" }, // optional, can help in managing visibility
    assetref:{type:Schema.Types.ObjectId, ref: "assets", required: true},
    images: [
      {
        image: { type: String},
        update: { type: String },
        createdAt: { type: Date, default: Date.now },
      }
    ],
    lat: { type: Number, },
    long: { type: Number,  }
  },
  { timestamps: true }
);

const DesignModel = model("designs", DesignSchema);

export default DesignModel;
