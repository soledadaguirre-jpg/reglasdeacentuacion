// Data structure
const data = {
  ejercicios: {
    nivel_basico: [
      { palabra: 'cafe', respuesta: 'café', tipo: 'aguda', explicacion: 'Termina en vocal' },
      { palabra: 'lapiz', respuesta: 'lápiz', tipo: 'grave', explicacion: 'Termina en consonante que no es N o S' },
      { palabra: 'musica', respuesta: 'música', tipo: 'esdrújula', explicacion: 'Las esdrújulas siempre llevan tilde' },
      { palabra: 'arbol', respuesta: 'árbol', tipo: 'grave', explicacion: 'Termina en consonante que no es N o S' },
      { palabra: 'acion', respuesta: 'acción', tipo: 'aguda', explicacion: 'Termina en N' },
      { palabra: 'pajaro', respuesta: 'pájaro', tipo: 'esdrújula', explicacion: 'Las esdrújulas siempre llevan tilde' },
      { palabra: 'corazon', respuesta: 'corazón', tipo: 'aguda', explicacion: 'Termina en N' },
      { palabra: 'examen', respuesta: 'examen', tipo: 'grave', explicacion: 'Termina en N, no lleva tilde' },
      { palabra: 'Peru', respuesta: 'Perú', tipo: 'aguda', explicacion: 'Termina en vocal' },
      { palabra: 'sabado', respuesta: 'sábado', tipo: 'esdrújula', explicacion: 'Las esdrújulas siempre llevan tilde' }
    ],
    nivel_intermedio: [
      { palabra: 'tambien', respuesta: 'también', tipo: 'aguda', explicacion: 'Termina en N' },
      { palabra: 'util', respuesta: 'útil', tipo: 'grave', explicacion: 'Termina en consonante que no es N o S' },
      { palabra: 'telefono', respuesta: 'teléfono', tipo: 'esdrújula', explicacion: 'Las esdrújulas siempre llevan tilde' },
      { palabra: 'matematicas', respuesta: 'matemáticas', tipo: 'esdrújula', explicacion: 'Las esdrújulas siempre llevan tilde' },
      { palabra: 'carcel', respuesta: 'cárcel', tipo: 'grave', explicacion: 'Termina en consonante que no es N o S' },
      { palabra: 'jamas', respuesta: 'jamás', tipo: 'aguda', explicacion: 'Termina en S' },
      { palabra: 'digamelo', respuesta: 'dígamelo', tipo: 'sobresdrújula', explicacion: 'Las sobresdrújulas siempre llevan tilde' },
      { palabra: 'rapido', respuesta: 'rápido', tipo: 'esdrújula', explicacion: 'Las esdrújulas siempre llevan tilde' },
      { palabra: 'acion', respuesta: 'acción', tipo: 'aguda', explicacion: 'Termina en N' },
      { palabra: 'dificil', respuesta: 'difícil', tipo: 'grave', explicacion: 'Termina en consonante que no es N o S' }
    ]
  },
  tilde_diacritica_ejercicios: [
    { frase: '___ sabes la respuesta', opciones: ['Tu', 'Tú'], respuesta: 'Tú' },
    { frase: 'Quiero ___ con limón', opciones: ['te', 'té'], respuesta: 'té' },
    { frase: '___ dijo que vendría', opciones: ['El', 'Él'], respuesta: 'Él' },
    { frase: 'Dame ___ información', opciones: ['mas', 'más'], respuesta: 'más' },
    { frase: 'Dijo que ___ a la fiesta', opciones: ['si', 'sí'], respuesta: 'sí' },
    { frase: 'No ___ qué hacer', opciones: ['se', 'sé'], respuesta: 'sé' },
    { frase: 'Eso es para ___', opciones: ['mi', 'mí'], respuesta: 'mí' },
    { frase: '___ casa está lejos', opciones: ['Tu', 'Tú'], respuesta: 'Tu' }
  ]
};

// State management (using in-memory variables)
let currentSection = 'home';
let currentLevel = '';
let currentExercises = [];
let currentExerciseIndex = 0;
let correctCount = 0;
let incorrectCount = 0;
let hasAnswered = false;

// Progress tracking
let progressData = {
  basicCompleted: 0,
  basicCorrect: 0,
  intermediateCompleted: 0,
  intermediateCorrect: 0,
  diacriticaCompleted: 0,
  diacriticaCorrect: 0
};

// Navigation functions
function navigateTo(section) {
  // Hide all sections
  document.querySelectorAll('.section').forEach(sec => {
    sec.classList.remove('active');
  });
  
  // Show target section
  const targetSection = document.getElementById(`${section}-section`);
  if (targetSection) {
    targetSection.classList.add('active');
    currentSection = section;
  }
  
  // Update progress display if navigating to progress section
  if (section === 'progreso') {
    updateProgressDisplay();
  }
}

// Tab switching for theory section
function showTab(tabName) {
  // Remove active class from all tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.remove('active');
  });
  
  // Add active class to clicked tab
  event.target.classList.add('active');
  
  // Show corresponding content
  const tabContent = document.getElementById(`tab-${tabName}`);
  if (tabContent) {
    tabContent.classList.add('active');
  }
}

// Practice exercises functions
function startPractice(level) {
  currentLevel = level;
  
  // Get exercises for the level
  if (level === 'basico') {
    currentExercises = [...data.ejercicios.nivel_basico];
  } else {
    currentExercises = [...data.ejercicios.nivel_intermedio];
  }
  
  // Shuffle exercises
  shuffleArray(currentExercises);
  
  // Reset counters
  currentExerciseIndex = 0;
  correctCount = 0;
  incorrectCount = 0;
  hasAnswered = false;
  
  // Hide level selector, show practice area
  document.getElementById('level-selector').classList.add('hidden');
  document.getElementById('practice-area').classList.remove('hidden');
  document.getElementById('practice-summary').classList.add('hidden');
  
  // Load first exercise
  loadExercise();
}

function loadExercise() {
  const exercise = currentExercises[currentExerciseIndex];
  
  // Update display
  document.getElementById('current-exercise').textContent = `${currentExerciseIndex + 1}/10`;
  document.getElementById('correct-count').textContent = correctCount;
  document.getElementById('incorrect-count').textContent = incorrectCount;
  document.getElementById('word-display').textContent = exercise.palabra;
  
  // Clear input and feedback
  document.getElementById('answer-input').value = '';
  document.getElementById('feedback').classList.add('hidden');
  document.getElementById('feedback').classList.remove('correct', 'incorrect');
  
  // Show verify button, hide next button
  document.getElementById('verify-btn').classList.remove('hidden');
  document.getElementById('next-btn').classList.add('hidden');
  
  hasAnswered = false;
  
  // Focus input
  document.getElementById('answer-input').focus();
}

function verifyAnswer() {
  if (hasAnswered) return;
  
  const userAnswer = document.getElementById('answer-input').value.trim();
  
  if (!userAnswer) {
    alert('Por favor, escribe una respuesta antes de verificar.');
    return;
  }
  
  const exercise = currentExercises[currentExerciseIndex];
  const isCorrect = normalizeString(userAnswer) === normalizeString(exercise.respuesta);
  
  hasAnswered = true;
  
  // Update counters
  if (isCorrect) {
    correctCount++;
  } else {
    incorrectCount++;
  }
  
  // Update display
  document.getElementById('correct-count').textContent = correctCount;
  document.getElementById('incorrect-count').textContent = incorrectCount;
  
  // Show feedback
  const feedbackDiv = document.getElementById('feedback');
  const feedbackIcon = document.getElementById('feedback-icon');
  const feedbackText = document.getElementById('feedback-text');
  
  if (isCorrect) {
    feedbackDiv.classList.add('correct');
    feedbackIcon.textContent = '✅';
    feedbackText.innerHTML = `<strong>¡Correcto!</strong><br>La respuesta es: <strong>${exercise.respuesta}</strong><br><em>Palabra ${exercise.tipo}: ${exercise.explicacion}</em>`;
  } else {
    feedbackDiv.classList.add('incorrect');
    feedbackIcon.textContent = '❌';
    feedbackText.innerHTML = `<strong>Incorrecto</strong><br>La respuesta correcta es: <strong>${exercise.respuesta}</strong><br><em>Palabra ${exercise.tipo}: ${exercise.explicacion}</em>`;
  }
  
  feedbackDiv.classList.remove('hidden');
  
  // Hide verify button, show next button
  document.getElementById('verify-btn').classList.add('hidden');
  document.getElementById('next-btn').classList.remove('hidden');
}

function nextExercise() {
  currentExerciseIndex++;
  
  if (currentExerciseIndex < currentExercises.length) {
    loadExercise();
  } else {
    showPracticeSummary();
  }
}

function showPracticeSummary() {
  // Update progress data
  if (currentLevel === 'basico') {
    progressData.basicCompleted++;
    progressData.basicCorrect += correctCount;
  } else {
    progressData.intermediateCompleted++;
    progressData.intermediateCorrect += correctCount;
  }
  
  // Calculate percentage
  const percentage = Math.round((correctCount / currentExercises.length) * 100);
  
  // Update summary display
  document.getElementById('final-score').textContent = `${correctCount}/${currentExercises.length}`;
  document.getElementById('final-percentage').textContent = `${percentage}%`;
  
  // Motivational message
  let message = '';
  if (percentage === 100) {
    message = '🌟 ¡Perfecto! ¡Dominas las reglas de acentuación!';
  } else if (percentage >= 80) {
    message = '🎉 ¡Excelente trabajo! Vas muy bien.';
  } else if (percentage >= 60) {
    message = '👍 ¡Buen trabajo! Sigue practicando para mejorar.';
  } else {
    message = '💪 No te desanimes. Repasa las reglas y vuelve a intentarlo.';
  }
  
  document.getElementById('motivational-message').textContent = message;
  
  // Hide practice area, show summary
  document.getElementById('practice-area').classList.add('hidden');
  document.getElementById('practice-summary').classList.remove('hidden');
}

function restartPractice() {
  startPractice(currentLevel);
}

function backToLevelSelector() {
  document.getElementById('level-selector').classList.remove('hidden');
  document.getElementById('practice-area').classList.add('hidden');
  document.getElementById('practice-summary').classList.add('hidden');
}

// Diacritical accent exercises
let diacriticaExercises = [];
let diacriticaIndex = 0;
let diacriticaCorrect = 0;
let diacriticaIncorrect = 0;
let diacriticaAnswered = false;
let selectedOption = null;

function startDiacriticaPractice() {
  // Shuffle exercises
  diacriticaExercises = [...data.tilde_diacritica_ejercicios];
  shuffleArray(diacriticaExercises);
  
  // Reset counters
  diacriticaIndex = 0;
  diacriticaCorrect = 0;
  diacriticaIncorrect = 0;
  diacriticaAnswered = false;
  selectedOption = null;
  
  // Hide theory, show exercises
  document.getElementById('diacritica-theory').classList.add('hidden');
  document.getElementById('diacritica-exercise').classList.remove('hidden');
  document.getElementById('diacritica-summary').classList.add('hidden');
  
  // Load first exercise
  loadDiacriticaExercise();
}

function loadDiacriticaExercise() {
  const exercise = diacriticaExercises[diacriticaIndex];
  
  // Update display
  document.getElementById('diacritica-current').textContent = `${diacriticaIndex + 1}/${diacriticaExercises.length}`;
  document.getElementById('diacritica-correct').textContent = diacriticaCorrect;
  document.getElementById('diacritica-incorrect').textContent = diacriticaIncorrect;
  document.getElementById('diacritica-sentence').textContent = exercise.frase;
  
  // Clear feedback
  document.getElementById('diacritica-feedback').classList.add('hidden');
  document.getElementById('diacritica-feedback').classList.remove('correct', 'incorrect');
  document.getElementById('diacritica-next-btn').classList.add('hidden');
  
  // Create option buttons
  const optionsDiv = document.getElementById('diacritica-options');
  optionsDiv.innerHTML = '';
  
  exercise.opciones.forEach(option => {
    const button = document.createElement('button');
    button.className = 'option-btn';
    button.textContent = option;
    button.onclick = () => selectDiacriticaOption(option, button);
    optionsDiv.appendChild(button);
  });
  
  diacriticaAnswered = false;
  selectedOption = null;
}

function selectDiacriticaOption(option, button) {
  if (diacriticaAnswered) return;
  
  // Remove previous selection
  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.classList.remove('selected');
  });
  
  // Mark as selected
  button.classList.add('selected');
  selectedOption = option;
  
  // Verify immediately
  verifyDiacriticaAnswer(option);
}

function verifyDiacriticaAnswer(answer) {
  if (diacriticaAnswered) return;
  
  const exercise = diacriticaExercises[diacriticaIndex];
  const isCorrect = answer === exercise.respuesta;
  
  diacriticaAnswered = true;
  
  // Update counters
  if (isCorrect) {
    diacriticaCorrect++;
  } else {
    diacriticaIncorrect++;
  }
  
  // Update display
  document.getElementById('diacritica-correct').textContent = diacriticaCorrect;
  document.getElementById('diacritica-incorrect').textContent = diacriticaIncorrect;
  
  // Show feedback
  const feedbackDiv = document.getElementById('diacritica-feedback');
  const feedbackIcon = document.getElementById('diacritica-feedback-icon');
  const feedbackText = document.getElementById('diacritica-feedback-text');
  
  if (isCorrect) {
    feedbackDiv.classList.add('correct');
    feedbackIcon.textContent = '✅';
    feedbackText.innerHTML = `<strong>¡Correcto!</strong><br>La respuesta es: <strong>${exercise.respuesta}</strong>`;
  } else {
    feedbackDiv.classList.add('incorrect');
    feedbackIcon.textContent = '❌';
    feedbackText.innerHTML = `<strong>Incorrecto</strong><br>La respuesta correcta es: <strong>${exercise.respuesta}</strong>`;
  }
  
  feedbackDiv.classList.remove('hidden');
  
  // Disable all option buttons
  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.disabled = true;
  });
  
  // Show next button
  document.getElementById('diacritica-next-btn').classList.remove('hidden');
}

function nextDiacriticaExercise() {
  diacriticaIndex++;
  
  if (diacriticaIndex < diacriticaExercises.length) {
    loadDiacriticaExercise();
  } else {
    showDiacriticaSummary();
  }
}

function showDiacriticaSummary() {
  // Update progress data
  progressData.diacriticaCompleted++;
  progressData.diacriticaCorrect += diacriticaCorrect;
  
  // Calculate percentage
  const percentage = Math.round((diacriticaCorrect / diacriticaExercises.length) * 100);
  
  // Update summary display
  document.getElementById('diacritica-final-score').textContent = `${diacriticaCorrect}/${diacriticaExercises.length}`;
  document.getElementById('diacritica-final-percentage').textContent = `${percentage}%`;
  
  // Motivational message
  let message = '';
  if (percentage === 100) {
    message = '🌟 ¡Perfecto! ¡Dominas la tilde diacrítica!';
  } else if (percentage >= 80) {
    message = '🎉 ¡Excelente trabajo! La tilde diacrítica ya no tiene secretos para ti.';
  } else if (percentage >= 60) {
    message = '👍 ¡Buen trabajo! Repasa la tabla y vuelve a intentarlo.';
  } else {
    message = '💪 La tilde diacrítica puede ser complicada. Repasa la teoría y practica más.';
  }
  
  document.getElementById('diacritica-motivational').textContent = message;
  
  // Hide exercise, show summary
  document.getElementById('diacritica-exercise').classList.add('hidden');
  document.getElementById('diacritica-summary').classList.remove('hidden');
}

function restartDiacritica() {
  document.getElementById('diacritica-theory').classList.remove('hidden');
  document.getElementById('diacritica-exercise').classList.add('hidden');
  document.getElementById('diacritica-summary').classList.add('hidden');
}

// Progress functions
function updateProgressDisplay() {
  // Calculate totals
  const totalExercises = (progressData.basicCompleted * 10) + 
                        (progressData.intermediateCompleted * 10) + 
                        (progressData.diacriticaCompleted * 8);
  
  const totalCorrect = progressData.basicCorrect + 
                      progressData.intermediateCorrect + 
                      progressData.diacriticaCorrect;
  
  const globalPercentage = totalExercises > 0 ? 
    Math.round((totalCorrect / totalExercises) * 100) : 0;
  
  // Update cards
  document.getElementById('total-exercises').textContent = totalExercises;
  document.getElementById('global-percentage').textContent = `${globalPercentage}%`;
  document.getElementById('basic-completed').textContent = progressData.basicCompleted;
  document.getElementById('intermediate-completed').textContent = progressData.intermediateCompleted;
  document.getElementById('diacritica-completed').textContent = progressData.diacriticaCompleted;
  
  // Update progress bars
  const basicPercentage = progressData.basicCompleted > 0 ? 
    Math.round((progressData.basicCorrect / (progressData.basicCompleted * 10)) * 100) : 0;
  const intermediatePercentage = progressData.intermediateCompleted > 0 ? 
    Math.round((progressData.intermediateCorrect / (progressData.intermediateCompleted * 10)) * 100) : 0;
  const diacriticaPercentage = progressData.diacriticaCompleted > 0 ? 
    Math.round((progressData.diacriticaCorrect / (progressData.diacriticaCompleted * 8)) * 100) : 0;
  
  document.getElementById('basic-bar').style.width = `${basicPercentage}%`;
  document.getElementById('basic-bar-text').textContent = `${basicPercentage}%`;
  
  document.getElementById('intermediate-bar').style.width = `${intermediatePercentage}%`;
  document.getElementById('intermediate-bar-text').textContent = `${intermediatePercentage}%`;
  
  document.getElementById('diacritica-bar').style.width = `${diacriticaPercentage}%`;
  document.getElementById('diacritica-bar-text').textContent = `${diacriticaPercentage}%`;
  
  // Motivational message
  let message = '';
  if (totalExercises === 0) {
    message = 'Comienza a practicar para ver tu progreso.';
  } else if (globalPercentage >= 90) {
    message = '¡Increíble! Eres un experto en acentuación. ¡Sigue así!';
  } else if (globalPercentage >= 70) {
    message = '¡Muy bien! Tu progreso es excelente. Continúa practicando.';
  } else if (totalExercises >= 30) {
    message = 'Has practicado bastante. Repasa las reglas y mejora tu puntuación.';
  } else {
    message = '¡Buen comienzo! Sigue practicando para mejorar.';
  }
  
  document.getElementById('progress-motivation').textContent = message;
}

function resetProgress() {
  if (confirm('¿Estás seguro de que quieres resetear todas tus estadísticas?')) {
    progressData = {
      basicCompleted: 0,
      basicCorrect: 0,
      intermediateCompleted: 0,
      intermediateCorrect: 0,
      diacriticaCompleted: 0,
      diacriticaCorrect: 0
    };
    updateProgressDisplay();
  }
}

// Utility functions
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function normalizeString(str) {
  return str.toLowerCase().trim();
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
  // Allow Enter key to submit answer in practice
  const answerInput = document.getElementById('answer-input');
  if (answerInput) {
    answerInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        if (!hasAnswered) {
          verifyAnswer();
        } else {
          nextExercise();
        }
      }
    });
  }
});