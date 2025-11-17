const registerCuration = (req, res) => {
  try {
    // 1. req.body에서 데이터 추출
    const { trendy, personality, practicality, costEffectiveness, comment, nickname, password } = req.body;

    // 2. 데이터 유효성 검사
    if (!trendy || !personality || !practicality || !costEffectiveness || !comment || !nickname || !password) {
      return res.status(400).json({ message: '모든 필드를 입력해주세요.' });
    }

    // 3. 데이터 처리 (지금은 콘솔에 출력, 추후 DB에 저장)
    const newCuration = {
      trendy,
      personality,
      practicality,
      costEffectiveness,
      comment,
      nickname,
      // 실제 서비스에서는 비밀번호를 암호화해서 저장해야 합니다.
    };
    console.log('새 큐레이팅 등록:', newCuration);

    // 4. 성공 응답 전송
    res.status(201).json({
      message: '큐레이팅이 성공적으로 등록되었습니다!',
      data: newCuration,
    });

  } catch (error) {
    // 5. 에러 처리
    console.error('큐레이팅 등록 중 에러 발생:', error);
    res.status(500).json({ message: '서버 에러가 발생했습니다.' });
  }
};

// 다른 파일에서 이 함수를 사용할 수 있도록 export 합니다.
module.exports = {
  registerCuration,
};