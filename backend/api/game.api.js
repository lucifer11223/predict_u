import { students } from "../data/students.js";

const questionMap = {
    // Core Identity
    "core.gender": "Are you female?",
    "core.religion": "Are you Hindu?",
    "core.hosteler": "Are you a hosteler?",
    "core.lateral": "Are you a lateral entry student?",
    "core.glasses": "Do you wear glasses?",

    // Academics
    "academics.cgpa9plus": "Is your CGPA 9 or above?",
    "academics.backlog": "Do you have any backlogs?",

    // Appearance & Style (Updated)
    "appearance.height": "Are you taller than average?", 
    "appearance.baggy": "Do you prefer wearing baggy clothes?",
    "appearance.beautiful": "Are you considered attractive or handsome?",

    // Social & Location (Updated)
    "social.relationship": "Are you currently in a relationship?",
    "location.nearMarket": "Do you live near the market area?"
};

export const getNextQuestion = async (req, res) => {
  try {
    const { history } = req.body;
    let filteredStudents = [...students];

    // 1. Filter students based on current history
    history.forEach(step => {
      filteredStudents = filteredStudents.filter(s => {
        const keys = step.key.split('.');
        const val = keys.reduce((obj, k) => obj[k], s);
        return val === step.value;
      });
    });

    // 2. Winner found
    if (filteredStudents.length === 1) {
      return res.json({ finished: true, student: filteredStudents[0] });
    }

    // 3. No matches left
    if (filteredStudents.length === 0) {
      return res.status(404).json({ error: "ZERO_MATCHES_FOUND" });
    }

    // 4. Get next best question
    const askedKeys = history.map(h => h.key);
    const availableKeys = Object.keys(questionMap).filter(k => !askedKeys.includes(k));

    let nextQuestion = null;
    if (availableKeys.length > 0) {
      const bestKey = availableKeys.sort((a, b) => {
        const getDiff = (key) => {
          const yesCount = filteredStudents.filter(s => {
            const keys = key.split('.');
            const v = keys.reduce((obj, k) => obj[k], s);
            return v === "Y" || v === "F";
          }).length;
          return Math.abs((filteredStudents.length / 2) - yesCount);
        };
        return getDiff(a) - getDiff(b);
      })[0];
      nextQuestion = { key: bestKey, label: questionMap[bestKey] };
    }else if(filteredStudents.length > 1 || availableKeys.length === 0){
      // If no questions left but multiple students remain
      return res.json({ finished: true, isMultiple: true, students: filteredStudents });
    }

    // 5. Response with current reliable names
    res.json({
      finished: false,
      remainingCount: filteredStudents.length,
      nextQuestion: nextQuestion,
      reliableNames: filteredStudents.map(s => s.name) // The live list
    });

  } catch (err) {
    res.status(500).json({ error: "DATABASE_INTERRUPT" });
  }
};