import express from 'express';
const userRouter = express.Router();

// 회원가입
userRouter.post('/register', (req, res) => {
  // 회원가입 로직
  res.json({ message: '회원가입 완료' });
});

// 로그인
userRouter.post('/login', (req, res) => {
  // 로그인 로직
  res.json({ message: '로그인 성공' });
});

// 사용자 정보 조회
userRouter.get('/:id', (req, res) => {
  // 사용자 정보 조회 로직
  res.json({ message: '사용자 정보 조회' });
});

// 사용자 정보 수정
userRouter.patch('/:id', (req, res) => {
  // 사용자 정보 수정 로직
  res.json({ message: '사용자 정보 수정' });
});

// 사용자 삭제
userRouter.delete('/:id', (req, res) => {
  // 사용자 삭제 로직
  res.json({ message: '사용자 삭제' });
});

export default userRouter;