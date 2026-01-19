/**
 * Vietnamese Language Constants
 * UI text constants in Vietnamese for the application
 */

export const VI = {
  // Common
  common: {
    loading: 'Đang tải...',
    error: 'Có lỗi xảy ra',
    save: 'Lưu',
    cancel: 'Hủy',
    submit: 'Nộp bài',
    next: 'Tiếp theo',
    previous: 'Quay lại',
    retry: 'Thử lại',
    skip: 'Bỏ qua',
    close: 'Đóng',
    confirm: 'Xác nhận',
    delete: 'Xóa',
    edit: 'Chỉnh sửa',
    create: 'Tạo mới',
    back: 'Quay lại',
  },

  // Auth
  auth: {
    login: 'Đăng nhập',
    logout: 'Đăng xuất',
    register: 'Đăng ký',
    email: 'Email',
    password: 'Mật khẩu',
    name: 'Họ và tên',
    forgotPassword: 'Quên mật khẩu?',
    loginError: 'Email hoặc mật khẩu không đúng',
    registerSuccess: 'Đăng ký thành công!',
    loginSuccess: 'Đăng nhập thành công!',
  },

  // Roles
  roles: {
    admin: 'Quản trị viên',
    teacher: 'Giáo viên',
    student: 'Học sinh',
  },

  // Course Management
  course: {
    title: 'Khóa học',
    courses: 'Danh sách khóa học',
    createCourse: 'Tạo khóa học mới',
    editCourse: 'Chỉnh sửa khóa học',
    deleteCourse: 'Xóa khóa học',
    courseName: 'Tên khóa học',
    courseDescription: 'Mô tả khóa học',
    noCourses: 'Chưa có khóa học nào',
    courseCreated: 'Khóa học đã được tạo thành công',
    courseUpdated: 'Khóa học đã được cập nhật',
    courseDeleted: 'Khóa học đã được xóa',
  },

  // Lesson
  lesson: {
    title: 'Bài học',
    lessons: 'Danh sách bài học',
    createLesson: 'Tạo bài học mới',
    editLesson: 'Chỉnh sửa bài học',
    deleteLesson: 'Xóa bài học',
    lessonContent: 'Nội dung bài học',
    lessonSummary: 'Tóm tắt bài giảng',
    unlock: 'Mở khóa bài học',
    lock: 'Khóa bài học',
    locked: 'Đã khóa',
    unlocked: 'Đã mở',
    noLessons: 'Chưa có bài học nào',
  },

  // Exercise
  exercise: {
    title: 'Bài tập',
    exercises: 'Danh sách bài tập',
    createExercise: 'Tạo bài tập',
    editExercise: 'Chỉnh sửa bài tập',
    deleteExercise: 'Xóa bài tập',
    question: 'Câu hỏi',
    answer: 'Đáp án',
    type: 'Loại bài tập',
    fillInBlank: 'Điền từ',
    multipleChoice: 'Trắc nghiệm',
    speaking: 'Luyện nói',
    noExercises: 'Chưa có bài tập nào',
  },

  // Voice/Recording
  voice: {
    startRecording: 'Nhấn để nói',
    stopRecording: 'Dừng ghi âm',
    listening: 'Đang nghe...',
    recording: 'Đang ghi âm...',
    processing: 'Đang xử lý...',
    microphoneRequired: 'Cần quyền truy cập microphone',
    microphoneBlocked:
      'Microphone bị chặn. Vui lòng cho phép trong cài đặt trình duyệt.',
    allowMicrophone: 'Cho phép microphone',
    microphoneInstructions:
      'Để làm bài tập nói, vui lòng cho phép truy cập microphone của bạn.',
    unsupportedBrowser:
      'Trình duyệt không hỗ trợ ghi âm. Vui lòng sử dụng Chrome hoặc Edge.',
    playQuestion: 'Nghe câu hỏi',
    playAnswer: 'Nghe câu trả lời mẫu',
  },

  // Conversation/Practice
  conversation: {
    botSays: 'Bot nói:',
    yourTurn: 'Đến lượt bạn',
    tryAgain: 'Hãy thử lại',
    goodJob: 'Tốt lắm! 🎉',
    excellent: 'Xuất sắc! 🎉',
    almostThere: 'Gần đúng rồi! Thử lại nhé.',
    incorrect: 'Chưa đúng. Thử lại!',
    hint: 'Gợi ý',
    showHint: 'Hiện gợi ý',
    hideHint: 'Ẩn gợi ý',
    attemptsLeft: 'Còn {count} lần thử',
    noAttemptsLeft: 'Đã hết lần thử',
    skipping: 'Chuyển sang câu tiếp theo...',
    matchRate: 'Độ chính xác: {rate}%',
    score: 'Điểm',
    passed: 'Đạt ✓',
    failed: 'Chưa đạt',
    correctAnswer: 'Câu trả lời đúng:',
  },

  // Results
  results: {
    title: 'Kết quả',
    yourScore: 'Điểm của bạn',
    totalScore: 'Tổng điểm',
    correctAnswers: 'Câu đúng',
    incorrectAnswers: 'Câu sai',
    accuracy: 'Độ chính xác',
    timeSpent: 'Thời gian',
    feedback: 'Nhận xét',
    tryAgain: 'Làm lại',
    nextLesson: 'Bài tiếp theo',
    backToList: 'Quay lại danh sách',
  },

  // Class
  class: {
    title: 'Lớp học',
    classes: 'Danh sách lớp',
    createClass: 'Tạo lớp mới',
    editClass: 'Chỉnh sửa lớp',
    deleteClass: 'Xóa lớp',
    className: 'Tên lớp',
    classDescription: 'Mô tả lớp',
    accessCode: 'Mã truy cập',
    shareLink: 'Chia sẻ link',
    shareQR: 'Chia sẻ mã QR',
    copyCode: 'Sao chép mã',
    copyLink: 'Sao chép link',
    linkCopied: 'Đã sao chép!',
    students: 'Học sinh',
    noStudents: 'Chưa có học sinh nào',
    studentCount: '{count} học sinh',
    noClasses: 'Chưa có lớp học nào',
  },

  // Progress
  progress: {
    title: 'Tiến độ',
    completed: 'Đã hoàn thành',
    inProgress: 'Đang học',
    notStarted: 'Chưa bắt đầu',
    lessonsCompleted: 'Bài học hoàn thành',
    exercisesCompleted: 'Bài tập hoàn thành',
    averageScore: 'Điểm trung bình',
    totalTime: 'Tổng thời gian',
  },

  // Teacher Dashboard
  teacher: {
    dashboard: 'Bảng điều khiển',
    myCourses: 'Khóa học của tôi',
    myClasses: 'Lớp học của tôi',
    students: 'Học sinh',
    submissions: 'Bài nộp của học sinh',
    reviewSubmission: 'Xem bài nộp',
    studentName: 'Tên học sinh',
    submittedAt: 'Thời gian nộp',
    playRecording: 'Nghe ghi âm',
    noSubmissions: 'Chưa có bài nộp',
    unlockLesson: 'Mở khóa bài học',
    lockLesson: 'Khóa bài học',
  },

  // Student
  student: {
    dashboard: 'Trang chủ',
    myLearning: 'Học tập',
    myCourses: 'Khóa học của tôi',
    progress: 'Tiến độ',
    enterAccessCode: 'Nhập mã truy cập',
    joinClass: 'Tham gia lớp',
    accessCodePlaceholder: 'VD: ABC123',
    startLearning: 'Bắt đầu học',
    continueLesson: 'Tiếp tục bài học',
  },

  // Errors
  errors: {
    networkError: 'Lỗi kết nối. Vui lòng kiểm tra internet.',
    serverError: 'Lỗi máy chủ. Vui lòng thử lại sau.',
    notFound: 'Không tìm thấy',
    unauthorized: 'Bạn không có quyền truy cập',
    forbidden: 'Không được phép',
    lessonLocked: 'Bài học chưa được mở khóa',
    invalidAccessCode: 'Mã truy cập không đúng',
    classNotFound: 'Không tìm thấy lớp học',
    courseNotFound: 'Không tìm thấy khóa học',
    lessonNotFound: 'Không tìm thấy bài học',
    required: 'Trường này là bắt buộc',
    invalidFormat: 'Định dạng không hợp lệ',
    tooShort: 'Quá ngắn',
    tooLong: 'Quá dài',
  },

  // Validation
  validation: {
    required: '{field} là bắt buộc',
    minLength: '{field} phải có ít nhất {min} ký tự',
    maxLength: '{field} không được vượt quá {max} ký tự',
    email: 'Email không hợp lệ',
    passwordMatch: 'Mật khẩu không khớp',
    passwordStrength:
      'Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường và số',
  },

  // Notifications
  notifications: {
    success: 'Thành công!',
    error: 'Có lỗi xảy ra!',
    warning: 'Cảnh báo!',
    info: 'Thông tin',
    saved: 'Đã lưu',
    deleted: 'Đã xóa',
    updated: 'Đã cập nhật',
    created: 'Đã tạo',
  },
};

/**
 * Format Vietnamese text with parameters
 */
export function formatVI(
  template: string,
  params: Record<string, string | number>
): string {
  return template.replace(/{(\w+)}/g, (match, key) => {
    return String(params[key] ?? match);
  });
}
