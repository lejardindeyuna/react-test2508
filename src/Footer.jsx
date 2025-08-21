import styled from "styled-components";

const FooterWrap = styled.footer`
  height: 80px;
  background: #ffffffff;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  color: black;
`;

export default function Footer() {
    return <FooterWrap>© 2025 Yuna company. All rights reserved.</FooterWrap>;
}