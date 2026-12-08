import { useLocation, useNavigate } from 'react-router-dom';
import { scrollToSection } from '../utils/scroll';

export function useGoToSection() {
  const location = useLocation();
  const navigate = useNavigate();

  return (sectionId: string) => {
    if (location.pathname === '/') {
      scrollToSection(sectionId);
      return;
    }
    navigate('/', { state: { scrollTo: sectionId } });
  };
}
