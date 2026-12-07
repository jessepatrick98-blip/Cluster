import { Student } from "../Model/student.js";

//Create a New Student
export const createStudent = async (req, res) => {
    try {
        const { name, email, grade, age } = req.body;

        const student = await Student.create({ name, email, grade, age })
        console.log("Student created:", student);
        res.status(201)
            .json({
                message: "Student created successfully",
                student
            })
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
}

// Delete a Student by ID
export const deleteStudent = async (req, res) => {
    const { id } = req.body;

    try {
        const student = await Student.findByIdAndDelete(id);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json({
            message: "Student deleted successfully",
            student
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    };
};

// update a student by ID

export const updateStudent = async (req, res) => {
    const { id, name, email,grade, age} = req.body;

    try{
        const student = await Student.findByIdAndUpdate(id, { name, email, grade, age }, { new: true, runValidators: true });
    

    if (!student){
        return res.status(404).json({message: "Student not found"});
    };

    res.status(200).json({
        message: "Student updated  successfully",
        student
    });
    }
    catch (error){
        res.status(400).json({ message: error.message });
    }
};

// Get a Student by ID
export const getStudent = async (req, res) => {
    const { id } = req.body;
    try {
        const student = await Student.findById(id);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json({
            message: "Student retrieved successfully",
            student
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
