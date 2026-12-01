import { Request, Response } from "express";
import addTalentPoolCandidateByRecruiterService from "../../services/recruiter/addTalentPoolCandidateByRecruiterService";
import { RECRUITER_ERROR_MESSAGES } from '../../constants/recruiterErrorMessages';

const addTalentPoolCandidateByRecruiter = (req: Request, res: Response) => {
    const candidateDetails = req.body;
    const userId = (req as any).user?.userId;
    candidateDetails.createdAt = new Date();
    candidateDetails.lastUpdatedAt = new Date();
    candidateDetails.createdBy = userId;
    if (candidateDetails?.comments?.length) {
       candidateDetails.comments = candidateDetails.comments.map((comment: any) => ({
        ...comment,
        userId: userId, 
        updatedAt: new Date()
    }));
    }
    addTalentPoolCandidateByRecruiterService
        .addTalentPoolCandidatesByRecruiter(candidateDetails)
        .then((responseAfterCandidateAdded: any) => {
            res.status(200).json({ responseAfterCandidateAdded });
        })
        .catch((error: any) => {
            console.error(`Error in adding talent pool to tracker: ${error}`);
            res.status(500).json({ success: false, message: RECRUITER_ERROR_MESSAGES.ERROR_ADDING_POOL_CANDIDATE_DETAILS });
        })
}

export default { addTalentPoolCandidateByRecruiter };
