export type Language = "pt" | "en" | "es";

export const content = {
    pt: {
        nav: {
            about: "Sobre",
            technologies: "Tecnologias",
            projects: "Projetos",
            experience: "Jornada",
            contact: "Contato",
            resume: "Currículo",
        },

        hero: {
            label: "Full Stack Developer",
            titleFirst: "Carlos",
            titleSecond: "Henrique",
            description:
                "Desenvolvedor full-stack em formação, focado em construir APIs, sistemas organizados e soluções escaláveis com Node.js, React, TypeScript e PostgreSQL.",
            projectsButton: "Ver Projetos",
            contactButton: "Entrar em Contato",
        },

        about: {
            sectionTitle: "Sobre mim",
            nameLabel: "Nome",
            ageLabel: "Idade",
            locationLabel: "Localização",
            name: "Carlos Henrique Ramos",
            age: "22 anos",
            location: "Santa Catarina, Brasil",
            paragraph1:
                "Atuo na área de tecnologia com foco em desenvolvimento full-stack, construindo soluções web, APIs e integrações com atenção à organização, escalabilidade e clareza técnica.",
            paragraph2:
                "Minha experiência envolve desenvolvimento de aplicações internas, estruturação de sistemas, integração com bancos de dados e criação de projetos próprios voltados para resolver problemas reais com código limpo e bem estruturado.",
        },

        experience: {
            sectionTitle: "Jornada",
            items: [
                {
                    year: "2025 - Atual",
                    role: "Estagiário de Desenvolvimento Back-End",
                    place: "Intelbras",
                    description:
                        "Atuação em soluções internas, estruturação de aplicações, integração de dados corporativos e apoio ao desenvolvimento de sistemas voltados para eficiência operacional.",
                },
                {
                    year: "2024 - 2025",
                    role: "Suporte Técnico de TI",
                    place: "Clínica ICAMED",
                    description:
                        "Experiência com suporte técnico, diagnóstico de problemas, manutenção de sistemas e atendimento a usuários, fortalecendo visão prática sobre infraestrutura, operação e resolução de incidentes.",
                },
                {
                    year: "Em evolução",
                    role: "Desenvolvedor Full-Stack",
                    place: "Projetos pessoais",
                    description:
                        "Desenvolvimento de APIs, dashboards, bots e aplicações web com foco em autenticação, banco de dados, organização de código, integrações externas e boas práticas de desenvolvimento.",
                },
            ],
        },

        sections: {
            technologies: "Tecnologias",
            projects: "Projetos",
            contact: "Contato",
        },

        projects: [
            {
                name: "FreelasAPI",
                description:
                    "API para uma plataforma de freelancers, com autenticação, cadastro de usuários, publicação de vagas, candidaturas e controle de permissões.",
                button: "Ver repositório",
            },
            {
                name: "Bot Discord de Promoções Tech",
                description:
                    "Bot focado em promoções de hardware e tecnologia, com lógica para evitar envios repetidos e organização por canais.",
                button: "Ver repositório",
            },
            {
                name: "Aura Weather",
                description:
                    "API REST de um dashboard de clima desenvolvido em dupla, com autenticação JWT, integração com a OpenWeather, sistema de cidades favoritas e alertas climáticos.",
                button: "Ver repositório",
            },
            {
                name: "Projetos no GitHub",
                description:
                    "Repositório com projetos, estudos e implementações práticas desenvolvidas para evolução técnica contínua.",
                button: "Ver GitHub",
            },
        ],

        contact: {
            sectionTitle: "Contato",
            title: "Vamos construir algo?",
            description:
                "Estou aberto a oportunidades, projetos, aprendizado e conexões na área de desenvolvimento.",
            github: "GitHub",
            linkedin: "LinkedIn",
            email: "E-mail",
        },

        footer: "© 2026 Carlos Henrique Ramos",

        resumeHref: "/curriculos/curriculo-carlos-henrique-pt.pdf",

    },

    en: {
        nav: {
            about: "About",
            technologies: "Technologies",
            projects: "Projects",
            experience: "Journey",
            contact: "Contact",
            resume: "Resume",
        },

        hero: {
            label: "Full Stack Developer",
            titleFirst: "Carlos",
            titleSecond: "Henrique",
            description:
                "Full-stack developer in training, focused on building APIs, organized systems, and scalable solutions with Node.js, React, TypeScript, and PostgreSQL.",
            projectsButton: "View Projects",
            contactButton: "Contact Me",
        },

        about: {
            sectionTitle: "About me",
            nameLabel: "Name",
            ageLabel: "Age",
            locationLabel: "Location",
            name: "Carlos Henrique Ramos",
            age: "22 years old",
            location: "Santa Catarina, Brazil",
            paragraph1:
                "I work in technology with a focus on full-stack development, building web solutions, APIs, and integrations with attention to organization, scalability, and technical clarity.",
            paragraph2:
                "My experience includes internal application development, system structuring, database integration, and personal projects designed to solve real problems through clean and well-structured code.",
        },

        experience: {
            sectionTitle: "Journey",
            items: [
                {
                    year: "2025 - Present",
                    role: "Back-End Development Intern",
                    place: "Intelbras",
                    description:
                        "Working on internal solutions, application structuring, corporate data integration, and support for system development focused on operational efficiency.",
                },
                {
                    year: "2024 - 2025",
                    role: "IT Technical Support",
                    place: "ICAMED Clinic",
                    description:
                        "Experience with technical support, issue diagnosis, system maintenance, and user assistance, strengthening practical knowledge of infrastructure, operations, and incident resolution.",
                },
                {
                    year: "Ongoing",
                    role: "Full-Stack Developer",
                    place: "Personal Projects",
                    description:
                        "Development of APIs, dashboards, bots, and web applications focused on authentication, databases, code organization, external integrations, and development best practices.",
                },
            ],
        },

        sections: {
            technologies: "Technologies",
            projects: "Projects",
            contact: "Contact",
        },

        projects: [
            {
                name: "FreelasAPI",
                description:
                    "API for a freelance platform with authentication, user registration, job posting, applications, and permission control.",
                button: "View repository",
            },
            {
                name: "Tech Deals Discord Bot",
                description:
                    "Discord bot focused on hardware and technology deals, with logic to avoid repeated posts and organize deals by channels.",
                button: "View repository",
            },
            {
                name: "Aura Weather",
                description:
                    "REST API for a weather dashboard built as a pair project, featuring JWT authentication, OpenWeather integration, favorite cities, and weather alerts.",
                button: "View repository",
            },
            {
                name: "GitHub Projects",
                description:
                    "Repository with projects, studies, and practical implementations developed for continuous technical growth.",
                button: "View GitHub",
            },
        ],

        contact: {
            sectionTitle: "Contact",
            title: "Shall we build something?",
            description:
                "I am open to opportunities, projects, learning experiences, and professional connections in software development.",
            github: "GitHub",
            linkedin: "LinkedIn",
            email: "Email",
        },

        footer: "© 2026 Carlos Henrique Ramos",

        resumeHref: "/curriculos/carlos-henrique-ramos-resume-en.pdf",
    },

    es: {
        nav: {
            about: "Sobre mí",
            technologies: "Tecnologías",
            projects: "Proyectos",
            experience: "Trayectoria",
            contact: "Contacto",
            resume: "Currículum",
        },

        hero: {
            label: "Full Stack Developer",
            titleFirst: "Carlos",
            titleSecond: "Henrique",
            description:
                "Desarrollador full-stack en formación, enfocado en construir APIs, sistemas organizados y soluciones escalables con Node.js, React, TypeScript y PostgreSQL.",
            projectsButton: "Ver Proyectos",
            contactButton: "Entrar en Contacto",
        },

        about: {
            sectionTitle: "Sobre mí",
            nameLabel: "Nombre",
            ageLabel: "Edad",
            locationLabel: "Ubicación",
            name: "Carlos Henrique Ramos",
            age: "22 años",
            location: "Santa Catarina, Brasil",
            paragraph1:
                "Trabajo en el área de tecnología con enfoque en desarrollo full-stack, creando soluciones web, APIs e integraciones con atención a la organización, escalabilidad y claridad técnica.",
            paragraph2:
                "Mi experiencia incluye desarrollo de aplicaciones internas, estructuración de sistemas, integración con bases de datos y proyectos personales orientados a resolver problemas reales con código limpio y bien estructurado.",
        },

        experience: {
            sectionTitle: "Trayectoria",
            items: [
                {
                    year: "2025 - Actual",
                    role: "Pasante de Desarrollo Back-End",
                    place: "Intelbras",
                    description:
                        "Trabajo en soluciones internas, estructuración de aplicaciones, integración de datos corporativos y apoyo al desarrollo de sistemas orientados a la eficiencia operativa.",
                },
                {
                    year: "2024 - 2025",
                    role: "Soporte Técnico de TI",
                    place: "Clínica ICAMED",
                    description:
                        "Experiencia con soporte técnico, diagnóstico de problemas, mantenimiento de sistemas y atención a usuarios, fortaleciendo conocimientos prácticos sobre infraestructura, operación y resolución de incidentes.",
                },
                {
                    year: "En evolución",
                    role: "Desarrollador Full-Stack",
                    place: "Proyectos personales",
                    description:
                        "Desarrollo de APIs, dashboards, bots y aplicaciones web con enfoque en autenticación, bases de datos, organización de código, integraciones externas y buenas prácticas de desarrollo.",
                },
            ],
        },

        sections: {
            technologies: "Tecnologías",
            projects: "Proyectos",
            contact: "Contacto",
        },

        projects: [
            {
                name: "FreelasAPI",
                description:
                    "API para una plataforma de freelancers, con autenticación, registro de usuarios, publicación de vacantes, postulaciones y control de permisos.",
                button: "Ver repositorio",
            },
            {
                name: "Bot Discord de Promociones Tech",
                description:
                    "Bot de Discord enfocado en promociones de hardware y tecnología, con lógica para evitar publicaciones repetidas y organización por canales.",
                button: "Ver repositorio",
            },
            {
                name: "Aura Weather",
                description:
                    "API REST de un dashboard de clima desarrollado en dúo, con autenticación JWT, integración con OpenWeather, sistema de ciudades favoritas y alertas climáticas.",
                button: "Ver repositorio",
            },
            {
                name: "Proyectos en GitHub",
                description:
                    "Repositorio con proyectos, estudios e implementaciones prácticas desarrolladas para la evolución técnica continua.",
                button: "Ver GitHub",
            },
        ],

        contact: {
            sectionTitle: "Contacto",
            title: "¿Construimos algo?",
            description:
                "Estoy abierto a oportunidades, proyectos, aprendizaje y conexiones profesionales en el área de desarrollo.",
            github: "GitHub",
            linkedin: "LinkedIn",
            email: "Correo",
        },

        footer: "© 2026 Carlos Henrique Ramos",

        resumeHref: "/curriculos/carlos-henrique-ramos-curriculum-es.pdf",
    },
};