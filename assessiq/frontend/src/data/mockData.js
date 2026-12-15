export const PROJECT_INFO = {
  name: 'Edvora',
  tagline: 'AI-Assisted Hybrid Assessment & Integrity Platform',
  university: 'PMAS Arid Agriculture University, Rawalpindi',
  supervisor: 'Ms. Nergis Gulzar Abbasi',
  members: [
    { name: 'Muhammad Umar', id: '23-Arid-571' },
    { name: 'Muhammad Rauf Akbar', id: '23-Arid-561' },
    { name: 'Muhammad Jawad', id: '23-Arid-558' },
  ],
  email: 'support@Edvora.example',
};

export const INITIAL_TASKS = [
  {
    id: 't1',
    course: 'Data Structures',
    title: 'Quiz 3: Stacks & LIFO',
    type: 'Quiz',
    deadline: 'Due in 2 days',
    totalMarks: 10,
    status: 'Pending',
    question: 'Explain how a stack works using the LIFO principle, its primary operations (push, pop), and one real-world use case.',
    referenceAnswer: 'A stack is a linear data structure following Last-In First-Out (LIFO). Push adds an element to the top; pop removes the top element. Used in undo operations and function call stacks.',
    submittedCount: 28,
    totalStudents: 30,
    reviewStatus: '12 to review',
    rubric: [
      { id: 'r1', name: 'Concept accuracy', maxMarks: 4 },
      { id: 'r2', name: 'Terminology', maxMarks: 3 },
      { id: 'r3', name: 'Completeness', maxMarks: 3 },
    ],
  },
  {
    id: 't2',
    course: 'Data Structures',
    title: 'Lab 4: Linked Lists',
    type: 'Lab',
    deadline: 'Due in 5 days',
    totalMarks: 20,
    status: 'Submitted',
    question: 'Implement a singly linked list with insertAtHead, deleteNode, and display functions in C++ or Python.',
    referenceAnswer: 'Node class with data and next pointer; handle empty list and head deletion edge cases.',
    submittedCount: 30,
    totalStudents: 30,
    reviewStatus: '2 flagged',
    rubric: [
      { id: 'r1', name: 'Logic & Edge Cases', maxMarks: 10 },
      { id: 'r2', name: 'Code Structure', maxMarks: 5 },
      { id: 'r3', name: 'Time Complexity', maxMarks: 5 },
    ],
  },
  {
    id: 't3',
    course: 'Operating Systems',
    title: 'Assignment 2: CPU Scheduling',
    type: 'Assignment',
    deadline: 'Closed',
    totalMarks: 10,
    status: 'Graded',
    question: 'Compare FCFS, SJF, and Round Robin scheduling algorithms with turnaround time examples.',
    referenceAnswer: 'FCFS is non-preemptive; SJF minimizes average waiting time; Round Robin uses time quantum for fairness.',
    submittedCount: 25,
    totalStudents: 30,
    reviewStatus: 'Reviewed',
    rubric: [
      { id: 'r1', name: 'Concept accuracy', maxMarks: 4 },
      { id: 'r2', name: 'Terminology', maxMarks: 3 },
      { id: 'r3', name: 'Completeness', maxMarks: 3 },
    ],
  },
];

export const STUDENT_RESULT = {
  taskId: 't3',
  course: 'Data Structures',
  taskTitle: 'Quiz 3: Stacks & LIFO',
  total: 7,
  maxTotal: 10,
  approvedBy: 'Approved by teacher',
  breakdown: [
    { name: 'Concept accuracy', got: 3, max: 4 },
    { name: 'Terminology', got: 2, max: 3 },
    { name: 'Completeness', got: 2, max: 3 },
  ],
  teacherComment: 'Good explanation of LIFO. Mention time complexity of push and pop next time.',
  learningTips: [
    'Revise Big-O notation for stack operations.',
    'Practise writing key terms such as push and pop carefully.',
  ],
  topicsToRevise: ['Big-O notation', 'Linked list implementation'],
  progressOverTime: [
    { label: 'Quiz 1', score: 65 },
    { label: 'Lab 2', score: 74 },
    { label: 'Assign 1', score: 70 },
    { label: 'Quiz 2', score: 82 },
    { label: 'Quiz 3', score: 70 },
  ],
};

export const TEACHER_SUBMISSIONS = [
  {
    id: 'sub1',
    studentId: '23-Arid-571',
    studentName: 'Muhammad Umar',
    taskTitle: 'Quiz 3: Stacks & LIFO',
    mode: 'Handwritten scan',
    status: 'AI-graded',
    aiScore: 7,
    maxScore: 10,
    aiContentProb: 18,
    sharedError: 'Shared rare error with 1 other student: "pussh"',
    extractedSegments: [
      { text: 'A stack is a linear data structure that follows the ', conf: 'high' },
      { text: 'LIFO', conf: 'med' },
      { text: ' principle. Elements are added using ', conf: 'high' },
      { text: 'pussh', conf: 'low' },
      { text: ' and removed using pop. A stack can be implemented with an array or a ', conf: 'high' },
      { text: 'linked list', conf: 'med' },
      { text: '.', conf: 'high' },
    ],
    criteria: [
      { name: 'Concept accuracy', got: 3, max: 4 },
      { name: 'Terminology', got: 2, max: 3 },
      { name: 'Completeness', got: 2, max: 3 },
    ],
    aiNote: 'push and pop explained; time complexity not mentioned.',
  },
  {
    id: 'sub2',
    studentId: '23-Arid-561',
    studentName: 'Muhammad Rauf Akbar',
    taskTitle: 'Quiz 3: Stacks & LIFO',
    mode: 'Typed',
    status: 'Flagged',
    aiScore: 8,
    maxScore: 10,
    aiContentProb: 22,
    sharedError: 'Shared rare error with 1 other student: "pussh"',
    extractedSegments: [
      { text: 'The stack uses ', conf: 'high' },
      { text: 'pussh', conf: 'low' },
      { text: ' and pop. Common in ', conf: 'high' },
      { text: 'undo operations', conf: 'med' },
      { text: '.', conf: 'high' },
    ],
    criteria: [
      { name: 'Concept accuracy', got: 4, max: 4 },
      { name: 'Terminology', got: 2, max: 3 },
      { text: 'Completeness', got: 2, max: 3 },
    ],
    aiNote: 'Clear LIFO explanation and valid undo use case.',
  },
  {
    id: 'sub3',
    studentId: '23-Arid-558',
    studentName: 'Muhammad Jawad',
    taskTitle: 'Lab 4: Linked Lists',
    mode: 'Code',
    status: 'Reviewed',
    aiScore: 18,
    maxScore: 20,
    aiContentProb: 9,
    sharedError: 'None',
    extractedSegments: [
      { text: 'void insertAtHead(Node*& head, int val) { Node* n = new Node(val); n->next = head; head = n; }', conf: 'high' },
    ],
    criteria: [
      { name: 'Logic & Edge Cases', got: 9, max: 10 },
      { name: 'Code Structure', got: 5, max: 5 },
      { name: 'Time Complexity', got: 4, max: 5 },
    ],
    aiNote: 'Clean pointer handling; minor comment on null check.',
  },
];

export const INITIAL_COURSES = [
  { id: 'c1', code: 'CS-201', name: 'Data Structures', studentsCount: 30, semester: 'Fall 2026' },
  { id: 'c2', code: 'CS-304', name: 'Operating Systems', studentsCount: 28, semester: 'Fall 2026' },
  { id: 'c3', code: 'CS-401', name: 'Artificial Intelligence', studentsCount: 32, semester: 'Fall 2026' },
];

export const INITIAL_USERS = [
  { id: 'u1', name: 'Muhammad Umar', uid: '23-Arid-571', role: 'Student', status: 'Active' },
  { id: 'u2', name: 'Ms. Nergis Abbasi', uid: 'T-001', role: 'Teacher', status: 'Active' },
  { id: 'u3', name: 'Muhammad Jawad', uid: '23-Arid-558', role: 'Student', status: 'Disabled' },
  { id: 'u4', name: 'Muhammad Rauf Akbar', uid: '23-Arid-561', role: 'Student', status: 'Active' },
];

export const CLASS_ROSTER = [
  { id: 'r1', name: 'Muhammad Umar', email: '23-arid-571@uaar.edu.pk', uid: '23-Arid-571', course: 'Data Structures', status: 'Approved' },
  { id: 'r2', name: 'Muhammad Rauf Akbar', email: '23-arid-561@uaar.edu.pk', uid: '23-Arid-561', course: 'Data Structures', status: 'Approved' },
  { id: 'r3', name: 'Muhammad Jawad', email: '23-arid-558@uaar.edu.pk', uid: '23-Arid-558', course: 'Data Structures', status: 'Approved' },
  { id: 'r4', name: 'Ayesha Khan', email: '23-arid-612@uaar.edu.pk', uid: '23-Arid-612', course: 'Data Structures', status: 'Pending Approval' },
];
