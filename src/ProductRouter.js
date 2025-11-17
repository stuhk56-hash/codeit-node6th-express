import express from 'express';
const productRouter = express.Router();

// 상품 목록 조회
productRouter.get('/', (req, res) => {
  res.json({ message: 'Product 목록' });
});

// 상품 추가
productRouter.post('/', (req, res) => {
  res.json({ message: 'Product 추가하기' });
});

// 상품 수정
productRouter.patch('/:id', (req, res) => {
  res.json({ message: 'Product 수정하기' });
});

// 상품 삭제
productRouter.delete('/:id', (req, res) => {
  res.json({ message: 'Product 삭제하기' });
});

export default productRouter;