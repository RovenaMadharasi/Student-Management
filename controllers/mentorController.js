import Mentor from '../models/Mentor.js'
import Student from '../models/Student.js';

export const createMentor = async (req, res) => {

    try {

        const {name, email} = req.body;

        const newMentor = new Mentor({
            name, 
            email
        })

        await newMentor.save();

        res.status(201).json({
            message: "Mentor created successfully",
            mentor: newMentor
        })
    }

    catch (error) {
        res.status(500).json({
            message: "Error creating mentor",
            error: error.message
        });
    }
};

export const assignStudents = async (req, res) => {
    try {
        const { mentorId } = req.params;
        const { studentIds } = req.body;

        const mentor = await Mentor.findById(mentorId);

        if (!mentor)
            return res.status(404).json({ message: "Mentor not found" });

        const students = await Student.find({
            _id: { $in: studentIds },
            mentor: null
        });

        if (students.length !== studentIds.length)
            return res.status(400).json({ message: "Invalid or already assigned students" });

        await Student.updateMany(
            { _id: { $in: studentIds } },
            { mentor: mentorId }
        );

        res.status(200).json({ message: "Students assigned successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


export const getMentorStudents = async (req, res) => {
    try {
        const { mentorId } = req.params;

        const mentor = await Mentor.findById(mentorId);

        if (!mentor)
            return res.status(404).json({ message: "Mentor not found" });

        const students = await Student.find({ mentor: mentorId });

        res.status(200).json({
            message: "Students retrieved successfully",
            students
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};