import express from 'express';
import { createMentor , assignStudents,  getMentorStudents} from '../controllers/mentorController.js';

const router = express.Router();

router.post('/', createMentor);
router.put('/:mentorId/assign-students', assignStudents);
router.get('/:mentorId/students', getMentorStudents);

export default router;