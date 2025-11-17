import express from 'express';
import multer from 'multer';
import productRouter from './ProductRouter.js';
import userRouter from './userRouter.js';

const app = express();
app.use(express.json());

// 전역 미들웨어
app.use((req, res, next) => {
  console.log('전역 미들웨어 로그');
  next();
});

// 파일 업로드 설정 (필요시)
const upload = multer({ dest: 'upload/' });

// 라우터 연결
app.use('/products', productRouter);
app.use('/users', userRouter);

// 서버 시작
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
