import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import styled from "styled-components";
import home2 from './assets/images/home2.jpg'
import sea1 from './assets/images/sea1.jpg'

const slides = [
   { id: 1, image: home2},
   { id: 2, image: sea1}
    
];

const SlideWrapper = styled.article`
  position: relative;
  width: 100%;
  height: 300px; /* 슬라이드 높이 고정 */
  overflow: hidden;
  border-radius: 8px;
`;

const SlideImage = styled(motion.img)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
    object-fit: contain; /* 확대 없이 화면 비율에 맞게 조정 */
`;

export default function Slider() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % slides.length);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    return (
        <SlideWrapper>
            <AnimatePresence>
                <SlideImage
                    key={slides[index].id}
                    src={slides[index].image}
                    alt={`slide-${index}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                />
            </AnimatePresence>
        </SlideWrapper>
    );
}