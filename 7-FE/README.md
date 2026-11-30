# 7주차 FE

회원가입, 로그인, 내 정보 화면을 만들었습니다.

- `/signup`은 이메일과 비밀번호 형식을 검사하고, 이메일과 닉네임 중복 확인을 거쳐야 가입 버튼이 열립니다.
- `/login` 화면을 만들고 헤더에 로그인 링크를 달았습니다. 실제 로그인 연동은 8주차에 합니다.
- `/my/edit`에서 닉네임 중복 확인과 프로필 이미지 미리보기를 하고, 수정 중인 값은 Zustand 스토어에 둡니다.

![회원가입](../docs/images/week-07-fe.png)

## 실행

```bash
cd 과제/미션/umcine
cp .env.example .env.local   # TMDB 읽기 토큰, BE 주소 입력
pnpm install
pnpm dev    # http://localhost:5173
pnpm test
```
