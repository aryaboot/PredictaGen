// Question bank for genetic risk assessment
// Questions are categorized by disease type and inheritance pattern

export const questionBank = {
  // Autosomal Dominant Diseases
  dominant: {
    huntington: {
      name: "Huntington's Disease",
      questions: [
        {
          id: 'hd_1',
          text: 'Do you experience involuntary movements or chorea?',
          category: 'symptom',
          weight: 25
        },
        {
          id: 'hd_2',
          text: 'Do you have difficulty with coordination or balance?',
          category: 'symptom',
          weight: 15
        },
        {
          id: 'hd_3',
          text: 'Do you experience cognitive decline or memory issues?',
          category: 'symptom',
          weight: 20
        },
        {
          id: 'hd_4',
          text: 'Does anyone in your immediate family have Huntington\'s disease?',
          category: 'family_history',
          weight: 40
        },
        {
          id: 'hd_5',
          text: 'Have you experienced mood swings or depression?',
          category: 'symptom',
          weight: 10
        }
      ]
    },
    marfan: {
      name: "Marfan Syndrome",
      questions: [
        {
          id: 'marfan_1',
          text: 'Do you have unusually long arms, legs, or fingers?',
          category: 'physical',
          weight: 20
        },
        {
          id: 'marfan_2',
          text: 'Have you been diagnosed with heart valve problems?',
          category: 'symptom',
          weight: 30
        },
        {
          id: 'marfan_3',
          text: 'Do you have vision problems or lens dislocation?',
          category: 'symptom',
          weight: 20
        },
        {
          id: 'marfan_4',
          text: 'Does anyone in your family have Marfan syndrome?',
          category: 'family_history',
          weight: 30
        }
      ]
    },
    breast_cancer: {
      name: "Hereditary Breast and Ovarian Cancer",
      questions: [
        {
          id: 'brca_1',
          text: 'Have you been diagnosed with breast cancer before age 50?',
          category: 'symptom',
          weight: 35
        },
        {
          id: 'brca_2',
          text: 'Do you have a family history of breast or ovarian cancer?',
          category: 'family_history',
          weight: 30
        },
        {
          id: 'brca_3',
          text: 'Have you been diagnosed with ovarian cancer?',
          category: 'symptom',
          weight: 35
        }
      ]
    },
    hypercholesterolemia: {
      name: "Familial Hypercholesterolemia",
      questions: [
        {
          id: 'fh_1',
          text: 'Do you have very high LDL cholesterol levels (>190 mg/dL)?',
          category: 'symptom',
          weight: 30
        },
        {
          id: 'fh_2',
          text: 'Do you have cholesterol deposits (xanthomas) on your skin?',
          category: 'physical',
          weight: 20
        },
        {
          id: 'fh_3',
          text: 'Do you have a family history of early heart disease?',
          category: 'family_history',
          weight: 30
        },
        {
          id: 'fh_4',
          text: 'Have you experienced chest pain or heart problems?',
          category: 'symptom',
          weight: 20
        }
      ]
    }
  },
  
  // Autosomal Recessive Diseases
  recessive: {
    cystic_fibrosis: {
      name: "Cystic Fibrosis",
      questions: [
        {
          id: 'cf_1',
          text: 'Do you experience frequent lung infections or breathing problems?',
          category: 'symptom',
          weight: 25
        },
        {
          id: 'cf_2',
          text: 'Do you have digestive problems or difficulty gaining weight?',
          category: 'symptom',
          weight: 20
        },
        {
          id: 'cf_3',
          text: 'Do you have unusually salty-tasting skin?',
          category: 'physical',
          weight: 15
        },
        {
          id: 'cf_4',
          text: 'Does anyone in your family have cystic fibrosis?',
          category: 'family_history',
          weight: 40
        }
      ]
    },
    sickle_cell: {
      name: "Sickle Cell Anemia",
      questions: [
        {
          id: 'sca_1',
          text: 'Do you experience episodes of severe pain (pain crises)?',
          category: 'symptom',
          weight: 30
        },
        {
          id: 'sca_2',
          text: 'Do you have anemia or fatigue?',
          category: 'symptom',
          weight: 20
        },
        {
          id: 'sca_3',
          text: 'Do you have a family history of sickle cell disease?',
          category: 'family_history',
          weight: 40
        },
        {
          id: 'sca_4',
          text: 'Have you had frequent infections?',
          category: 'symptom',
          weight: 10
        }
      ]
    },
    hemophilia: {
      name: "Hemophilia A",
      questions: [
        {
          id: 'hem_1',
          text: 'Do you experience prolonged bleeding from cuts or injuries?',
          category: 'symptom',
          weight: 30
        },
        {
          id: 'hem_2',
          text: 'Do you have frequent or spontaneous nosebleeds?',
          category: 'symptom',
          weight: 20
        },
        {
          id: 'hem_3',
          text: 'Do you bruise easily?',
          category: 'symptom',
          weight: 15
        },
        {
          id: 'hem_4',
          text: 'Does anyone in your family have hemophilia?',
          category: 'family_history',
          weight: 35
        }
      ]
    }
  },
  
  // Polygenic Diseases
  polygenic: {
    diabetes: {
      name: "Type 2 Diabetes",
      questions: [
        {
          id: 'diab_1',
          text: 'Do you have high blood sugar or diabetes?',
          category: 'symptom',
          weight: 30
        },
        {
          id: 'diab_2',
          text: 'Do you have a family history of diabetes?',
          category: 'family_history',
          weight: 25
        },
        {
          id: 'diab_3',
          text: 'Are you overweight or obese?',
          category: 'lifestyle',
          weight: 20
        },
        {
          id: 'diab_4',
          text: 'Do you have high blood pressure?',
          category: 'symptom',
          weight: 15
        },
        {
          id: 'diab_5',
          text: 'Do you lead a sedentary lifestyle?',
          category: 'lifestyle',
          weight: 10
        }
      ]
    },
    hypertension: {
      name: "Hypertension",
      questions: [
        {
          id: 'hyp_1',
          text: 'Do you have high blood pressure?',
          category: 'symptom',
          weight: 35
        },
        {
          id: 'hyp_2',
          text: 'Do you have a family history of high blood pressure?',
          category: 'family_history',
          weight: 25
        },
        {
          id: 'hyp_3',
          text: 'Do you consume high amounts of salt?',
          category: 'lifestyle',
          weight: 15
        },
        {
          id: 'hyp_4',
          text: 'Are you overweight?',
          category: 'lifestyle',
          weight: 15
        },
        {
          id: 'hyp_5',
          text: 'Do you experience stress regularly?',
          category: 'lifestyle',
          weight: 10
        }
      ]
    },
    alzheimer: {
      name: "Alzheimer's Disease (Early Onset)",
      questions: [
        {
          id: 'ad_1',
          text: 'Do you experience significant memory loss?',
          category: 'symptom',
          weight: 30
        },
        {
          id: 'ad_2',
          text: 'Do you have difficulty with problem-solving or planning?',
          category: 'symptom',
          weight: 20
        },
        {
          id: 'ad_3',
          text: 'Do you have a family history of Alzheimer\'s disease?',
          category: 'family_history',
          weight: 30
        },
        {
          id: 'ad_4',
          text: 'Did symptoms start before age 65?',
          category: 'symptom',
          weight: 20
        }
      ]
    }
  }
}

// Helper function to get all questions for a parent
export const getAllQuestions = () => {
  const allQuestions = []
  
  Object.keys(questionBank).forEach(inheritanceType => {
    Object.keys(questionBank[inheritanceType]).forEach(disease => {
      questionBank[inheritanceType][disease].questions.forEach(q => {
        allQuestions.push({
          ...q,
          disease: questionBank[inheritanceType][disease].name,
          inheritanceType
        })
      })
    })
  })
  
  return allQuestions
}

// Get questions by inheritance type
export const getQuestionsByType = (inheritanceType) => {
  const questions = []
  
  if (questionBank[inheritanceType]) {
    Object.keys(questionBank[inheritanceType]).forEach(disease => {
      questionBank[inheritanceType][disease].questions.forEach(q => {
        questions.push({
          ...q,
          disease: questionBank[inheritanceType][disease].name,
          inheritanceType
        })
      })
    })
  }
  
  return questions
}

// Get questions by disease
export const getQuestionsByDisease = (diseaseKey) => {
  for (const inheritanceType of Object.keys(questionBank)) {
    if (questionBank[inheritanceType][diseaseKey]) {
      return questionBank[inheritanceType][diseaseKey].questions.map(q => ({
        ...q,
        disease: questionBank[inheritanceType][diseaseKey].name,
        inheritanceType
      }))
    }
  }
  return []
}

