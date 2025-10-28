import { createContext, useContext, useMemo, useState } from 'react';

const dict = {
  en: {
    brandTag: 'Angola • Infrastructure • Mine Action • Environment',
    heroTitle: 'Operational excellence for safer, better-built communities.',
    heroLead: 'AfriPrim delivers mid-sized construction, remediation, and mine-action solutions—powered by seasoned leadership and trusted local partnerships.',
    exploreServices: 'Explore services',
    requestProposal: 'Request a proposal',
    whoWeAre: 'Who we are',
    aboutText: 'AfriPrim Solutions, LDA is an Angola-based company combining international program management with strong local delivery. We specialize in mine action support, environmental remediation, and construction services for public and private clients.',
    services: 'Services',
    whatWeDo: 'What we do',
    contact: 'Contact',
    talkToUs: 'Talk to us',
    letsBuild: 'Let’s build your project',
    contactLead: 'Email us a short brief and we’ll come back with options, budget ranges, and a mobilization plan.',
    yourName: 'Your name',
    email: 'Email',
    companyOptional: 'Company (optional)',
    projectBrief: 'Project brief…',
    sendInquiry: 'Send inquiry',
    sentOk: 'Thanks — your message has been sent.',
    sentFail: 'Could not send now. Please email info@afriprims.com.',
    home: 'Home',
    projects: 'Projects',
    stats1: 'Road corridors surveyed',
    stats2: 'Project capacity per engagement',
    stats3: 'Lean overhead',
    stats4: 'Daily internal, external by ANAM',
  },
  pt: {
    brandTag: 'Angola • Infraestruturas • Ação Contra Minas • Ambiente',
    heroTitle: 'Excelência operacional para comunidades mais seguras e bem construídas.',
    heroLead: 'A AfriPrim executa projetos médios de construção, remediação ambiental e ação contra minas — conduzidos por liderança experiente e parcerias locais confiáveis.',
    exploreServices: 'Ver serviços',
    requestProposal: 'Pedir proposta',
    whoWeAre: 'Quem somos',
    aboutText: 'A AfriPrim Solutions, LDA é uma empresa angolana que combina gestão internacional de programas com execução local robusta. Especialistas em apoio à ação contra minas, remediação ambiental e serviços de construção para clientes públicos e privados.',
    services: 'Serviços',
    whatWeDo: 'O que fazemos',
    contact: 'Contacto',
    talkToUs: 'Fale connosco',
    letsBuild: 'Vamos construir o seu projeto',
    contactLead: 'Envie um breve descritivo por email e responderemos com opções, intervalos de orçamento e um plano de mobilização.',
    yourName: 'O seu nome',
    email: 'Email',
    companyOptional: 'Empresa (opcional)',
    projectBrief: 'Breve descrição do projeto…',
    sendInquiry: 'Enviar proposta',
    sentOk: 'Obrigado — a sua mensagem foi enviada.',
    sentFail: 'Não foi possível enviar agora. Por favor, escreva para info@afriprims.com.',
    home: 'Início',
    projects: 'Projetos',
    stats1: 'Corredores rodoviários inspecionados',
    stats2: 'Capacidade por projeto',
    stats3: 'Overhead enxuto',
    stats4: 'Interno diário, externo pela ANAM',
  }
};

const I18nContext = createContext();
export function I18nProvider({ children }) {
  const [lang, setLang] = useState('en');
  const t = (key) => (dict[lang] && dict[lang][key]) || key;
  const value = useMemo(()=>({ lang, setLang, t }), [lang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
export const useI18n = () => useContext(I18nContext);
