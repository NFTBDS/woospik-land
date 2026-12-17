# 부동산 전문 정보포털
Sites 비공개 배포 v24 · 원본 커밋 2f996ed8bd6db7ed38144dcd63ee784b0c9f34da

## Netlify 수동 배포
ZIP을 푼 다음 index.html이 들어 있는 dist 폴더를 Netlify 수동 배포 영역에 끌어 놓으세요. 별도 빌드나 패키지 설치가 필요 없습니다. 기존 Sites의 비공개 설정은 Netlify로 이전되지 않으므로 공개 범위를 확인하세요.

## GitHub 자동 배포
NFTBDS/woospik-land 저장소의 루트에 압축을 푼 내용 전체를 넣고 저장소를 Netlify에 연결하세요. 기본 디렉터리와 빌드 명령은 비우고 게시 디렉터리는 dist로 둡니다. 루트의 netlify.toml에 게시 디렉터리를 설정했습니다. 이후 연결한 브랜치에 반영된 변경사항이 배포 대상입니다.

## 데이터 위치
dist/app.js에 디렉터리 항목, dist/offices.json에 동탄 사무소 목록이 들어 있습니다. CSS는 HTML 안에 포함되어 있습니다. maintenance 폴더에는 원본 커밋의 관리 이력이 들어 있습니다. 개인 보관함은 브라우저에 저장되므로 새 도메인에서는 별도로 시작합니다.
