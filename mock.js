import express from 'express';

const styleRouter = express.Router();

// 스타일(style) 데이터
const styleData = [
  { id: 1, name: 'Style Product 1' },
  { id: 2, name: 'Style Product 2' },
];

// 스타일(style) 데이터 목록 조회 라우트
styleRouter.get('/', (req, res) => {
  res.json(styleData);
});

// 특정 스타일(style) 데이터 조회 라우트
styleRouter.get('/:id', (req, res) => {
  const { id } = req.params;
  const data = styleData.find((item) => item.id === parseInt(id, 10));
  if (data) {
    res.json(data);
  } else {
    res.status(404).json({ message: 'Style not found' });
  }
});

export default styleRouter;