import express from "express";
import {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getAllApplications,
  submitApplication
} from "../controllers/jobController.js";
import upload from "../middlewares/upload.js";

const router = express.Router();

// Job CRUD routes
router.get("/", getAllJobs);
router.get("/:id", getJobById);
router.post("/", createJob);
router.put("/:id", updateJob);
router.delete("/:id", deleteJob);

// Application routes
router.get("/applications/all", getAllApplications);
router.post("/apply", upload.single("cvFile"), submitApplication);

export default router;