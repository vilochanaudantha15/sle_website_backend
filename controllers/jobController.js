// backend/controllers/jobController.js
import Job from "../models/Job.js";
import Application from "../models/Application.js";

// Get all jobs
export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.findAll();
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch jobs" });
  }
};

// Get single job by ID
export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch job" });
  }
};

// Create new job
export const createJob = async (req, res) => {
  try {
    const { title, category, subcategory, location, type, experience, salary, description } = req.body;
    
    // Validation
    if (!title || !category || !location || !type) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const jobData = {
      title,
      category,
      subcategory: subcategory || null,
      location,
      type,
      experience: experience || null,
      salary: salary || null,
      description: description || null
    };

    const jobId = await Job.create(jobData);
    res.status(201).json({ 
      message: "Job created successfully", 
      jobId,
      ...jobData
    });
  } catch (err) {
    console.error("Error creating job:", err);
    res.status(500).json({ message: "Failed to create job" });
  }
};

// Update job
export const updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, category, subcategory, location, type, experience, salary, description } = req.body;
    
    const jobData = {
      title,
      category,
      subcategory,
      location,
      type,
      experience,
      salary,
      description
    };

    const updated = await Job.update(id, jobData);
    if (!updated) {
      return res.status(404).json({ message: "Job not found" });
    }
    
    res.json({ message: "Job updated successfully", jobId: id, ...jobData });
  } catch (err) {
    console.error("Error updating job:", err);
    res.status(500).json({ message: "Failed to update job" });
  }
};

// Delete job
export const deleteJob = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Job.delete(id);
    
    if (!deleted) {
      return res.status(404).json({ message: "Job not found" });
    }
    
    res.json({ message: "Job deleted successfully" });
  } catch (err) {
    console.error("Error deleting job:", err);
    res.status(500).json({ message: "Failed to delete job" });
  }
};

// Applications (from your original code)
export const getAllApplications = async (req, res) => {
  try {
    const apps = await Application.findAll();
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch applications" });
  }
};

export const submitApplication = async (req, res) => {
  try {
    const cvFile = req.file;
    if (!cvFile) return res.status(400).json({ message: "CV required" });

    await Application.create(req.body, cvFile.filename);
    res.json({ message: "Application submitted!" });
  } catch (err) {
    res.status(500).json({ message: "Submission failed" });
  }
};