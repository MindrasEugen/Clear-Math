/**
 * Nucleo: Numeri e Algebra - Grado 11
 */
export const nucleoNumeri = {
  id: 'numeri',
  name: 'Numeri e Algebra',
  description: 'Misura degli angoli (gradi e radianti), valori notevoli delle funzioni goniometriche, relazione fondamentale della goniometria.',
  icon: 'numbers',
  color: '#006778',
  grades: [11],
  topics: [
    {
      id: 'grado11_numeri_misura_angoli',
      name: 'Misura degli angoli',
      nucleo: 'numeri',
      grade: 11,
      description: 'Misura degli angoli in gradi sessagesimali e in radianti: conversione tra le due unita di misura.',
      difficulty: 'low',
      icon: 'architecture',
      keywords: ['angoli', 'radianti', 'gradi sessagesimali', 'conversione', 'circonferenza goniometrica'],
      prerequisites: ['grado10_spazio_circonferenza'],
      learningObjectives: ['Convertire un angolo da gradi a radianti', 'Convertire un angolo da radianti a gradi', 'Riconoscere le misure notevoli espresse come frazioni di π']
    },
    {
      id: 'grado11_numeri_valori_notevoli',
      name: 'Valori notevoli delle funzioni goniometriche',
      nucleo: 'numeri',
      grade: 11,
      description: 'Seno, coseno e tangente degli angoli notevoli (0°, 30°, 45°, 60°, 90°); relazione fondamentale sin²x + cos²x = 1.',
      difficulty: 'mid',
      icon: 'calculate',
      keywords: ['seno', 'coseno', 'tangente', 'angoli notevoli', 'relazione fondamentale', 'goniometria'],
      prerequisites: ['grado11_numeri_misura_angoli'],
      learningObjectives: ['Ricordare i valori esatti di seno, coseno e tangente degli angoli notevoli', 'Applicare la relazione sin²x + cos²x = 1 per ricavare cos x noto sin x', 'Riconoscere quando la tangente non e definita']
    }
  ]
};

export default nucleoNumeri;
