import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

const HeaderWrap = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0px 30px;
  background: #ffffffff;
  color: black;
  position: relative;
   z-index: 9999;
`;

const Logo = styled.div`
  font-size: 24px;
  font-weight: bold;
`;

const Nav = styled.nav`
  display: flex;
  gap: 40px;
`;

const MenuItem = styled.div`
  position: relative;
`;

const MainLink = styled(Link)`
  color: black;
  text-decoration: none;
  font-size: 24px;
  font-weight: bold;
  &:hover {
    color: #1748e9ff;
  }
`;

const SubMenu = styled(motion.ul)`
  position: absolute;
  top: 40px;
  left: 0;
  background: white;
  color: black;
  list-style: none;
  padding: 10px;
  margin: 0;
  border-radius: 6px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
`;

const SubItem = styled(Link)`
  display: block;
  padding: 8px 12px;
  color: black;
  text-decoration: none;
  border-radius: 4px;
  &:hover {
    background: #eee;
    color: #004080;
  }
`;

export default function Header() {
    const [hoverIndex, setHoverIndex] = useState(null);

  const menus = [
    { title: "Top", link: "/menu1", subs: ["Blouse", "T-Shirts", "Shirts", "Knitwear"] },
    { title: "Outerwear", link: "/menu2", subs: ["Jacket", "Coat", "Cardigan", "Muffler"] },
    { title: "Pants", link: "/menu3", subs: ["Jeans", "Shorts", "Long", "Leggings"] },
    { title: "Accessories", link: "/menu4", subs: ["Earrings", "Necklaces", "Rings", "Bracelets"] },
  ];

    return (
        <HeaderWrap>
      <Logo>
        <Link to="/" style={{ color: "black", textDecoration: "none" }}>
          <img src="/images/love.png" alt="LOGO" style={{ height: "120px", verticalAlign: "middle" }} />
        </Link>
      </Logo>

            <Nav>
                {menus.map((menu, i) => (
                    <MenuItem
                        key={i}
                        onMouseEnter={() => setHoverIndex(i)}
                        onMouseLeave={() => setHoverIndex(null)}
                    >
                        <MainLink to={menu.link}>{menu.title}</MainLink>
                        <AnimatePresence>
                            {hoverIndex === i && (
                                <SubMenu
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.2 }}
                                >
                  {menu.subs.map((sub, j) => (
                    <li key={j}>
                      {menu.title === "Accessories" ? (
                        <a
                          href={`${menu.link}/sub${j + 1}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ display: 'block', padding: '8px 12px', color: 'black', textDecoration: 'none', borderRadius: '4px' }}
                        >
                          {sub}
                        </a>
                      ) : (
                        <SubItem to={`${menu.link}/sub${j + 1}`}>{sub}</SubItem>
                      )}
                    </li>
                  ))}
                                </SubMenu>
                            )}
                        </AnimatePresence>
                    </MenuItem>
                ))}
            </Nav>
        </HeaderWrap>
    );
}