import { useState } from "react";
import styled from "styled-components";

const ContentWrap = styled.main`
  display: grid;
  grid-template-columns: 2fr 2fr 1fr; /* 좌(공지/갤러리), 중(배너), 우(바로가기) */
  gap: 20px;
  margin: 20px 0;
`;

const Box = styled.section`
  background: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(255, 255, 255, 1);
`;

/* 좌측 공지/갤러리 탭 */
const TabMenu = styled.div`
  display: flex;
  margin-bottom: 10px;
`;

const TabItem = styled.button`
  flex: 1;
  padding: 8px 0;
  background: ${(props) => (props.$active ? "#383537ff" : "#ccc")};
  color: white;
  border: none;
  cursor: pointer;
  border-radius: 5px 5px 0 0;
`;

const TabContent = styled.div`
  background: #f9f9f9;
  padding: 10px;
  border-radius: 0 0 5px 5px;
`;

const NoticeList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  li {
    padding: 5px 0;
    border-bottom: 1px solid #ddd;
    cursor: pointer;
  }
  li:hover {
    color: #004080;
    font-weight: bold;
  }
`;

const GalleryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 5px;
  img {
    width: 100%;
    height: 80px;
    object-fit: cover;
    border-radius: 5px;
    cursor: pointer;
  }
`;

/* 중앙 배너 */
const BannerImage = styled.img`
  width: 60%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  display: block;
  margin: 0 auto;
`;

/* 우측 바로가기 */
const QuickMenu = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const QuickButton = styled.a`
  background: #383537ff;
  color: white;
  text-align: center;
  padding: 12px;
  border-radius: 6px;
  text-decoration: none;
  font-weight: bold;
  &:hover {
    background: #ccc;
  }
`;

export default function Content({ onShowPopup }) {
  const tabs = ["공지사항", "갤러리"];
  const [active, setActive] = useState(0);

  return (
    <ContentWrap>
      {/* 좌측 공지/갤러리 */}
      <Box>
        <TabMenu>
          {tabs.map((t, i) => (
            <TabItem key={i} $active={active === i} onClick={() => setActive(i)}>
              {t}
            </TabItem>
          ))}
        </TabMenu>
        <TabContent>
          {active === 0 ? (
            <NoticeList>
              <li onClick={onShowPopup}>신상품 출시 및 입고 안내</li>
              <li>할인 행사 및 프로모션</li>
              <li>교환 및 환불 안내</li>
              <li>회원 혜택 및 서비스 변경 안내</li>
            </NoticeList>
          ) : (
            <GalleryGrid>
              <img
                src=""
                alt="gallery1"
              />
              <img
                src=""
                alt="gallery2"
              />
              <img
                src=""
                alt="gallery3"
              />
              <img
                src=""
                alt="gallery4"
              />
            </GalleryGrid>
          )}
        </TabContent>
      </Box>

      {/* 중앙 배너 */}
      <Box>
        <BannerImage
          src="/images/soon.jpg"
          alt="센터 배너"
        />
      </Box>

      {/* 우측 바로가기 */}
      <Box>
        <h3>바로가기</h3>
        <QuickMenu>
          <QuickButton as="button" onClick={() => {
            const win = window.open('', '_blank', 'width=900,height=900');
            if (win) {
              win.document.write(`
                <html>
                  <head>
                    <title>룩북</title>
                    <style>

 .title {
      font-size: 2.2rem;
      font-family: 'Arial Black', 'Arial Bold', Arial, sans-serif;
      font-weight: bold;
      text-align: center;
      margin-bottom: 40px;
      color: #1748e9ff;
      letter-spacing: 2px;
    }

  body {
    margin: 0;
    padding: 20px;
    background: #fff;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 250px);
    gap: 30px;
    justify-content: center;
  }
  .grid img {
    width: 230px;
    height: 300px;
    object-fit: cover;
    border-radius: 10px;
    display: block;
    margin: 0 auto;
  }
</style>
                  </head>
                  <body>
<h1 class="title">25 Summer Collection</h1>
                
                    <div class="grid">
                      <img src="/images/kid1.jpg" alt="kid1" />
                      <img src="/images/kid2.jpg" alt="kid2" />
                      <img src="/images/kid3.jpg" alt="kid3" />
                      <img src="/images/kid4.jpg" alt="kid4" />
                      <img src="/images/kid5.jpg" alt="kid5" />
                      <img src="/images/kid6.jpg" alt="kid6" />
                      <img src="/images/kid7.jpg" alt="kid7" />
                      <img src="/images/kid8.jpg" alt="kid8" />
                      <img src="/images/kid9.jpg" alt="kid9" />
                    </div>
                  </body>
                </html>
              `);
              win.document.close();
            }
          }}>룩북</QuickButton>
          <QuickButton href="#"></QuickButton>
          <QuickButton href="#"></QuickButton>
          <QuickButton href="#"></QuickButton>
        </QuickMenu>
      </Box>
    </ContentWrap>
  );
}