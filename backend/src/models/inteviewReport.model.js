import mongoose, { mongo } from "mongoose";

/**
 * job description  : string (required)
 * resume : string
 * self-description :string
 *
 * technical :{
 * questions : {type : string},
 * answers : {type :string},
 * intention : {type : string}
 * }
 *
 * behavioural:{
 * questions : {type : string},
 * answers : {type :string},
 * intention : {type : string}}
 *
 * skills: {
 *     type : string
 * }
 *
 * preparation plan:{
 *  day : number,
 * plan : []
 * }
 */

const technicalQuestionSchema = new mongoose.Schema(
  {
    questions: {
      type: String,
      required: [true, "technial questions are required"],
    },
    answers: {
      type: String,
      required: [true, "technial answers are required"],
    },
    intention: {
      type: String,
      required: [true, "technial intension are required"],
    },
  },
  { _id: false },
);

const behaviouralQuestionSchema = new mongoose.Schema(
  {
    questions: {
      type: String,
      required: [true, "behavioural questions are required"],
    },
    answers: {
      type: String,
      required: [true, "behavioural answers are required"],
    },
    intention: {
      type: String,
      required: [true, "behavioural intension are required"],
    },
  },
  { _id: false },
);

const skillGapSchema = new mongoose.Schema(
  {
    skill: {
      type: String,
      required: [true, "skill are required"],
    },
    severenity: {
      type: String,
      enum: ["low", "medium", "high"],
      required: [true, "severenity is required"],
    },
  },
  {
    _id: false,
  },
);

const preparationPlanSchema = new mongoose.Schema(
  {
    day: {
      type: Number,
      required: [true, "day are required"],
    },
    focus: { type: String, required: [true, "focus is required"] },
    task: [
      {
        type: String,
        required: [true, "plan is required"],
      },
    ],
  },
  { _id: false },
);

const interviewReportSchema = new mongoose.Schema({
  jobDescription: {
    type: String,
    required: [true, "Job Description is required"],
  },

  resume: {
    type: String,
  },

  selfDescription: {
    type: String,
  },

  matchScore: {
    type: Number,
    min: 0,
    max: 100,
  },

  technicalQuestions: [technicalQuestionSchema],
  behaviouralQuestions: [behaviouralQuestionSchema],
  skillGap: [skillGapSchema],
  preparationPlan: [preparationPlanSchema],
  user : {type:mongoose.Schema.Types.ObjectId,
    ref:"users"
  },
  title:{
    type:String,
    required: [true, "Title is required"],
  }
},{timestamps:true});

const interviewReportModel = mongoose.model('Interview Report' , interviewReportSchema);
export {interviewReportModel};