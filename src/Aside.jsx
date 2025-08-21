import styled from "styled-components";

const AsideContainer = styled.aside`
  grid-area: aside;
  background: #efefef;
  padding: 20px;
  border-left: 2px solid #ddd;
`;

function Aside() {
    return (
        <AsideContainer>
            <h3>사이드바</h3>
            <ul>
                <li>
                    공지사항
                    <img
                        src=""
                        alt="공지 배너"
                        style={{ width: "100%", borderRadius: "8px", marginBottom: "10px" }}
                    />
                </li>
                <li>빠른 링크</li>
                <li>광고 영역</li>
            </ul>
        </AsideContainer>
    );
}

export default Aside;