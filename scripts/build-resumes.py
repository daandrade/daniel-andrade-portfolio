"""Build the public Portuguese and English resume PDFs."""

from __future__ import annotations

from pathlib import Path

from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[1]
FONT_DIR = Path(__file__).resolve().parent / "fonts"
QR_PATH = Path(__file__).resolve().parent / "assets" / "whatsapp-qr.png"
OUT_DIR = ROOT / "public" / "resume"

PAGE_W = 595.5
PAGE_H = 842.25
LEFT = 37.6
RIGHT = 558.0
CONTENT_W = RIGHT - LEFT
BULLET_X = 42.4
BULLET_TEXT_X = 52.5

NAME_COLOR = (0x15 / 255, 0x10 / 255, 0x26 / 255)
HEADING_COLOR = (0x22 / 255, 0x21 / 255, 0x21 / 255)
BODY_COLOR = (0x1A / 255, 0x1A / 255, 0x1A / 255)
RULE_COLOR = (0.102, 0.102, 0.102)

pdfmetrics.registerFont(TTFont("Lato", str(FONT_DIR / "Lato-Regular.ttf")))
pdfmetrics.registerFont(TTFont("Lato-Bold", str(FONT_DIR / "Lato-Bold.ttf")))
pdfmetrics.registerFont(TTFont("Lato-Black", str(FONT_DIR / "Lato-Black.ttf")))


PT = {
    "filename": "CV_Daniel_Andrade_PT.pdf",
    "title": "CV - Daniel Andrade",
    "name": "DANIEL ANDRADE",
    "role": "ENGENHEIRO DE SOFTWARE",
    "phone_label": "Telefone:",
    "phone": "(11) 98901-2825",
    "email_label": "E-mail:",
    "email": "andradedaniel467@gmail.com",
    "location": "Brasil",
    "objective_heading": "OBJETIVO",
    "objective": (
        "Atuar como Engenheiro de Software Sênior, contribuindo no desenvolvimento de sistemas "
        "escaláveis, arquitetura de software, integrações e soluções de alta performance."
    ),
    "summary_heading": "RESUMO PROFISSIONAL",
    "summary": (
        "Sou Engenheiro de Software com mais de 10 anos de experiência no desenvolvimento e evolução "
        "de sistemas, com forte atuação em PHP, Laravel, Symfony, ReactJS e Next.js. Possuo experiência "
        "em arquitetura de sistemas, APIs REST, microsserviços, integrações, webhooks, mensageria e "
        "processamento assíncrono. Atuo com bancos MySQL, PostgreSQL e SQL Server, incluindo análise de "
        "queries, indexação e otimização de performance. Tenho experiência com AWS, Docker, CI/CD, Clean "
        "Architecture e princípios SOLID, além de desenvolvimento de sistemas e fluxos financeiros críticos. "
        "Busco atuar como Engenheiro de Software Sênior, contribuindo para soluções robustas, escaláveis, "
        "performáticas e de alta qualidade."
    ),
    "education_heading": "FORMAÇÃO ACADÊMICA",
    "education": "Tecnólogo | Análise e Desenvolvimento de Sistemas | Universidade Paulista (UNIP) | 02/2020 - 02/2022",
    "experience_heading": "EXPERIÊNCIA PROFISSIONAL",
    "results_label": "Principais resultados:",
    "jobs_page_1": [
        {
            "header": "Sync Pay | Senior Developer | 05/2025 - 11/2026",
            "bullets": [
                "Desenvolvimento de checkout de alta performance com order bump, upsell e downsell.",
                "Integração com adquirentes, APIs e fluxos assíncronos utilizando filas, jobs e webhooks idempotentes.",
                "Otimização de APIs Laravel e aplicação de Clean Architecture, Service/Repository e princípios SOLID.",
            ],
            "results": (
                "Contribuição para a construção de soluções financeiras robustas, escaláveis e orientadas à "
                "performance, fortalecendo a confiabilidade dos fluxos transacionais."
            ),
        },
        {
            "header": "Dubpay | Tech Lead | 05/2024 - 06/2025",
            "bullets": [
                "Atuação técnica em arquitetura, escalabilidade, code review e definição de padrões de desenvolvimento.",
                "Desenvolvimento de integrações e fluxos financeiros críticos, com foco em consistência e integridade dos dados.",
                "Gestão de infraestrutura AWS EC2/S3 e implantação de testes automatizados para maior confiabilidade das aplicações.",
            ],
            "results": (
                "Contribuição para a evolução da arquitetura, qualidade do código, estabilidade das aplicações e "
                "redução de incidentes por meio de boas práticas e testes."
            ),
        },
        {
            "header": "Proesc | Senior Develop | 02/2024 - 05/2024",
            "bullets": [
                "Desenvolvimento de módulo financeiro com Laravel e PostgreSQL, estruturando regras de negócio e persistência.",
                "Implementação de interfaces com ReactJS e Next.js integradas a APIs REST.",
                "Otimização de queries e índices, containerização com Docker e integração com AWS S3.",
            ],
            "results": (
                "Contribuição para maior consistência entre backend e frontend e melhoria da performance dos "
                "fluxos críticos do módulo financeiro."
            ),
        },
        {
            "header": "TradeUp | Senior Develop | 04/2023 - 03/2024",
            "bullets": [
                "Desenvolvimento de aplicações backend escaláveis utilizando Laravel 9 e PHP 8.1.",
                "Integração com SQL Server e otimização de queries e banco de dados para melhoria de performance.",
                "Mentoria técnica e atuação em squads ágeis, apoiando boas práticas, qualidade e entregas contínuas.",
            ],
            "results": (
                "Contribuição para evolução da qualidade técnica, estabilidade das aplicações e otimização de "
                "gargalos de performance."
            ),
        },
    ],
    "jobs_page_2": [
        {
            "header": "Opah IT | Senior Develop | 11/2022 - 04/2023",
            "bullets": [
                "Desenvolvimento de aplicações backend com Yii e frontend utilizando Bootstrap e jQuery.",
                "Implantação e gestão de infraestrutura AWS, além da containerização de aplicações com Docker.",
                "Otimização de MySQL, versionamento com GitHub e atuação colaborativa em entregas contínuas.",
            ],
            "results": (
                "Contribuição para maior disponibilidade, escalabilidade, performance e estabilidade dos "
                "sistemas desenvolvidos."
            ),
        },
        {
            "header": "MAGNA SISTEMAS | Front-End Developer | 09/2021 - 10/2022",
            "bullets": [
                "Desenvolvimento de interfaces responsivas com ReactJS, Next.js e Material-UI a partir de protótipos UI/UX.",
                "Integração com APIs backend e implementação de funcionalidades dinâmicas com foco em performance.",
                "Aplicação de práticas de acessibilidade e atuação em ambiente Scrum durante o ciclo de desenvolvimento.",
            ],
            "results": (
                "Contribuição para interfaces mais responsivas, acessíveis e alinhadas aos requisitos de "
                "usabilidade e experiência do usuário."
            ),
        },
        {
            "header": "Acordo Online | Developer | 02/2020 - 06/2021",
            "bullets": [
                "Desenvolvimento de funcionalidades com PHP, Laravel e Vue.js para plataforma de negociações bancárias.",
                "Evolução de interfaces, regras de negócio e processos relacionados à negociação de dívidas online.",
                "Integração entre frontend e backend e alinhamento com negócio e stakeholders para entrega de soluções.",
            ],
            "results": (
                "Contribuição para evolução dos fluxos da plataforma, promovendo maior estabilidade, "
                "usabilidade e eficiência operacional."
            ),
        },
        {
            "header": "Liderança Cobranças | Developer | 07/2017 - 12/2019",
            "bullets": [
                "Desenvolvimento de portal interno com PHP e jQuery e criação de CRM personalizado utilizando Laravel.",
                "Implantação do Git para controle de versão e estruturação do fluxo de desenvolvimento.",
                "Revitalização de sistemas e sites institucionais e desenvolvimento de soluções para demandas operacionais.",
            ],
            "results": (
                "Desenvolvimento de CRM próprio que contribuiu para redução de custos com ferramentas "
                "externas e melhoria do suporte às operações."
            ),
        },
    ],
    "skills_heading": "HABILIDADES E QUALIFICAÇÕES",
    "skills": [
        "PHP, Laravel, Symfony e Yii",
        "ReactJS, Next.js, Vue.js, Material-UI, Bootstrap e jQuery",
        "APIs REST, microsserviços, webhooks, Redis, SQS, filas e processamento assíncrono",
        "MySQL, PostgreSQL, SQL Server, análise de queries, performance e indexação",
        "AWS EC2, S3 e SQS, Docker, GitHub e CI/CD",
        "System Design, Clean Architecture, Service/Repository, SOLID e testes automatizados",
    ],
    "competencies_heading": "COMPETÊNCIAS CHAVE",
    "competencies": (
        "Resolução de problemas | Pensamento analítico | Qualidade de código | Colaboração técnica | "
        "Visão sistêmica | Melhoria contínua"
    ),
}

EN = {
    "filename": "CV_Daniel_Andrade_EN.pdf",
    "title": "CV - Daniel Andrade",
    "name": "DANIEL ANDRADE",
    "role": "SOFTWARE ENGINEER",
    "phone_label": "Phone:",
    "phone": "+55 11 98901-2825",
    "email_label": "Email:",
    "email": "andradedaniel467@gmail.com",
    "location": "Brazil",
    "objective_heading": "OBJECTIVE",
    "objective": (
        "Work as a Senior Software Engineer, contributing to scalable systems, software architecture, "
        "integrations, and high-performance solutions."
    ),
    "summary_heading": "PROFESSIONAL SUMMARY",
    "summary": (
        "Software Engineer with more than 10 years of experience developing and evolving systems, with a "
        "strong background in PHP, Laravel, Symfony, ReactJS, and Next.js. Experience in system architecture, "
        "REST APIs, microservices, integrations, webhooks, messaging, and asynchronous processing. Hands-on "
        "with MySQL, PostgreSQL, and SQL Server, including query analysis, indexing, and performance optimization. "
        "Experience with AWS, Docker, CI/CD, Clean Architecture, and SOLID principles, as well as building "
        "critical financial systems and flows. Seeking a Senior Software Engineer role focused on robust, "
        "scalable, high-performance, high-quality solutions."
    ),
    "education_heading": "EDUCATION",
    "education": "Technologist | Systems Analysis and Development | Universidade Paulista (UNIP) | 02/2020 - 02/2022",
    "experience_heading": "PROFESSIONAL EXPERIENCE",
    "results_label": "Key results:",
    "jobs_page_1": [
        {
            "header": "Sync Pay | Senior Developer | 05/2025 - 11/2026",
            "bullets": [
                "Developed a high-performance checkout with order bump, upsell, and downsell.",
                "Integrated acquirers, APIs, and asynchronous flows using queues, jobs, and idempotent webhooks.",
                "Optimized Laravel APIs and applied Clean Architecture, Service/Repository, and SOLID principles.",
            ],
            "results": (
                "Contributed to building robust, scalable, performance-oriented financial solutions, "
                "strengthening the reliability of transactional flows."
            ),
        },
        {
            "header": "Dubpay | Tech Lead | 05/2024 - 06/2025",
            "bullets": [
                "Provided technical leadership in architecture, scalability, code review, and development standards.",
                "Developed integrations and critical financial flows, with a focus on data consistency and integrity.",
                "Managed AWS EC2/S3 infrastructure and introduced automated tests to improve application reliability.",
            ],
            "results": (
                "Contributed to architecture evolution, code quality, application stability, and incident "
                "reduction through best practices and testing."
            ),
        },
        {
            "header": "Proesc | Senior Developer | 02/2024 - 05/2024",
            "bullets": [
                "Developed a financial module with Laravel and PostgreSQL, structuring business rules and persistence.",
                "Built ReactJS and Next.js interfaces integrated with REST APIs.",
                "Optimized queries and indexes, containerized applications with Docker, and integrated with AWS S3.",
            ],
            "results": (
                "Contributed to greater consistency between backend and frontend and improved performance of "
                "critical flows in the financial module."
            ),
        },
        {
            "header": "TradeUp | Senior Developer | 04/2023 - 03/2024",
            "bullets": [
                "Developed scalable backend applications using Laravel 9 and PHP 8.1.",
                "Integrated with SQL Server and optimized queries and the database to improve performance.",
                "Provided technical mentoring and worked in agile squads, supporting best practices, quality, and continuous delivery.",
            ],
            "results": (
                "Contributed to technical quality, application stability, and optimization of performance bottlenecks."
            ),
        },
    ],
    "jobs_page_2": [
        {
            "header": "Opah IT | Senior Developer | 11/2022 - 04/2023",
            "bullets": [
                "Developed backend applications with Yii and frontend using Bootstrap and jQuery.",
                "Deployed and managed AWS infrastructure and containerized applications with Docker.",
                "Optimized MySQL, used GitHub for version control, and collaborated on continuous delivery.",
            ],
            "results": (
                "Contributed to greater availability, scalability, performance, and stability of the systems developed."
            ),
        },
        {
            "header": "MAGNA SISTEMAS | Front-End Developer | 09/2021 - 10/2022",
            "bullets": [
                "Developed responsive interfaces with ReactJS, Next.js, and Material-UI from UI/UX prototypes.",
                "Integrated with backend APIs and implemented dynamic features with a focus on performance.",
                "Applied accessibility practices and worked in a Scrum environment throughout the development cycle.",
            ],
            "results": (
                "Contributed to more responsive, accessible interfaces aligned with usability and user-experience requirements."
            ),
        },
        {
            "header": "Acordo Online | Developer | 02/2020 - 06/2021",
            "bullets": [
                "Developed features with PHP, Laravel, and Vue.js for a banking negotiation platform.",
                "Evolved interfaces, business rules, and processes related to online debt negotiation.",
                "Integrated frontend and backend and aligned with business teams and stakeholders to deliver solutions.",
            ],
            "results": (
                "Contributed to the evolution of platform flows, promoting greater stability, usability, and operational efficiency."
            ),
        },
        {
            "header": "Liderança Cobranças | Developer | 07/2017 - 12/2019",
            "bullets": [
                "Developed an internal portal with PHP and jQuery and built a custom CRM using Laravel.",
                "Introduced Git for version control and structured the development workflow.",
                "Revitalized systems and institutional websites and developed solutions for operational needs.",
            ],
            "results": (
                "Developed an in-house CRM that contributed to reducing costs with external tools and improving operational support."
            ),
        },
    ],
    "skills_heading": "SKILLS AND QUALIFICATIONS",
    "skills": [
        "PHP, Laravel, Symfony, and Yii",
        "ReactJS, Next.js, Vue.js, Material-UI, Bootstrap, and jQuery",
        "REST APIs, microservices, webhooks, Redis, SQS, queues, and asynchronous processing",
        "MySQL, PostgreSQL, SQL Server, query analysis, performance, and indexing",
        "AWS EC2, S3, and SQS, Docker, GitHub, and CI/CD",
        "System Design, Clean Architecture, Service/Repository, SOLID, and automated tests",
    ],
    "competencies_heading": "CORE COMPETENCIES",
    "competencies": (
        "Problem solving | Analytical thinking | Code quality | Technical collaboration | "
        "Systems thinking | Continuous improvement"
    ),
}


def wrap_text(text: str, font: str, size: float, width: float) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = word if not current else f"{current} {word}"
        if pdfmetrics.stringWidth(candidate, font, size) <= width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines or [""]


class ResumeCanvas:
    def __init__(self, path: Path, title: str) -> None:
        self.c = canvas.Canvas(str(path), pagesize=(PAGE_W, PAGE_H))
        self.c.setTitle(title)
        self.c.setAuthor("Daniel Andrade")
        self.c.setSubject("Professional resume")
        self.c.setCreator("Daniel Andrade Portfolio")
        self.y = PAGE_H

    def set_fill(self, color: tuple[float, float, float]) -> None:
        self.c.setFillColorRGB(*color)

    def draw_wrapped(
        self,
        text: str,
        x: float,
        font: str,
        size: float,
        width: float,
        leading: float,
        color: tuple[float, float, float] = BODY_COLOR,
    ) -> None:
        self.c.setFont(font, size)
        self.set_fill(color)
        for line in wrap_text(text, font, size, width):
            self.c.drawString(x, self.y, line)
            self.y -= leading

    def heading(self, text: str) -> None:
        self.c.setFont("Lato-Bold", 14)
        self.set_fill(HEADING_COLOR)
        self.c.drawString(LEFT, self.y, text)
        self.y -= 16.8
        self.c.setStrokeColorRGB(*RULE_COLOR)
        self.c.setLineWidth(0.75)
        self.c.line(LEFT, self.y, RIGHT, self.y)
        self.y -= 16.5

    def bullet(self, text: str, size: float = 9.5, leading: float = 12.8) -> None:
        lines = wrap_text(text, "Lato", size, RIGHT - BULLET_TEXT_X)
        self.set_fill(BODY_COLOR)
        self.c.circle(BULLET_X + 1.5, self.y + 2.4, 1.5, stroke=0, fill=1)
        self.c.setFont("Lato", size)
        for index, line in enumerate(lines):
            self.c.drawString(BULLET_TEXT_X, self.y, line)
            self.y -= leading if index < len(lines) - 1 else leading

    def results(self, label: str, text: str, size: float = 9.5, leading: float = 12.8) -> None:
        prefix = f"{label} "
        full = prefix + text
        lines = wrap_text(full, "Lato", size, CONTENT_W)
        # Keep the label bold on the first line, then continue in regular weight.
        first = lines[0]
        self.c.setFont("Lato-Black", size)
        self.set_fill(BODY_COLOR)
        if first.startswith(prefix):
            self.c.drawString(LEFT, self.y, label)
            label_w = pdfmetrics.stringWidth(prefix, "Lato-Black", size)
            remainder = first[len(prefix) :]
            self.c.setFont("Lato", size)
            self.c.drawString(LEFT + label_w, self.y, remainder)
        else:
            self.c.setFont("Lato", size)
            self.c.drawString(LEFT, self.y, first)
        self.y -= leading
        self.c.setFont("Lato", size)
        for line in lines[1:]:
            self.c.drawString(LEFT, self.y, line)
            self.y -= leading

    def job(self, job: dict[str, object], size: float = 9.5) -> None:
        self.c.setFont("Lato-Black", size)
        self.set_fill(BODY_COLOR)
        self.c.drawString(LEFT, self.y, str(job["header"]))
        self.y -= 12.8
        for bullet in job["bullets"]:  # type: ignore[union-attr]
            self.bullet(str(bullet), size=size)
        self.results(str(job.get("results_label", "")), str(job["results"]), size=size)
        self.y -= 8.4

    def save(self) -> None:
        self.c.save()


def draw_header(doc: ResumeCanvas, data: dict[str, object]) -> None:
    c = doc.c
    doc.y = PAGE_H - 48
    c.setFont("Lato-Black", 20.3)
    doc.set_fill(NAME_COLOR)
    c.drawString(LEFT, doc.y, str(data["name"]))
    doc.y -= 20
    c.setFont("Lato-Bold", 14)
    doc.set_fill(HEADING_COLOR)
    c.drawString(LEFT, doc.y, str(data["role"]))

    qr_size = 71.0
    c.drawImage(
        str(QR_PATH),
        478.3,
        PAGE_H - 125.5,
        width=qr_size,
        height=qr_size,
        mask="auto",
        preserveAspectRatio=True,
        anchor="c",
    )

    doc.y = PAGE_H - 98.5
    contact = [
        (str(data["phone_label"]), str(data["phone"])),
        (str(data["email_label"]), str(data["email"])),
    ]
    for label, value in contact:
        c.setFont("Lato-Black", 10)
        doc.set_fill(BODY_COLOR)
        c.drawString(LEFT, doc.y, label)
        label_w = pdfmetrics.stringWidth(f"{label} ", "Lato-Black", 10)
        c.setFont("Lato", 10)
        c.drawString(LEFT + label_w, doc.y, value)
        if label == data["email_label"]:
            c.linkURL(
                f"mailto:{data['email']}",
                (LEFT + label_w, doc.y - 2, LEFT + label_w + pdfmetrics.stringWidth(value, "Lato", 10), doc.y + 10),
                relative=0,
            )
        doc.y -= 13.5
    c.setFont("Lato", 10)
    c.drawString(LEFT, doc.y, str(data["location"]))
    doc.y = PAGE_H - 168


def build_resume(data: dict[str, object]) -> Path:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    path = OUT_DIR / str(data["filename"])
    doc = ResumeCanvas(path, str(data["title"]))
    draw_header(doc, data)

    doc.heading(str(data["objective_heading"]))
    doc.draw_wrapped(str(data["objective"]), LEFT, "Lato", 10, CONTENT_W, 13.5)
    doc.y -= 12

    doc.heading(str(data["summary_heading"]))
    doc.draw_wrapped(str(data["summary"]), LEFT, "Lato", 10, CONTENT_W, 13.5)
    doc.y -= 12

    doc.heading(str(data["education_heading"]))
    doc.bullet(str(data["education"]), size=10, leading=13.5)
    doc.y -= 8

    doc.heading(str(data["experience_heading"]))
    for job in data["jobs_page_1"]:  # type: ignore[union-attr]
        job = dict(job)
        job["results_label"] = data["results_label"]
        doc.job(job, size=9.5)

    doc.c.showPage()
    doc.y = PAGE_H - 36
    for job in data["jobs_page_2"]:  # type: ignore[union-attr]
        job = dict(job)
        job["results_label"] = data["results_label"]
        doc.job(job, size=10)

    doc.y -= 4
    doc.heading(str(data["skills_heading"]))
    for skill in data["skills"]:  # type: ignore[union-attr]
        doc.bullet(str(skill), size=10, leading=13.5)
    doc.y -= 10
    doc.heading(str(data["competencies_heading"]))
    doc.draw_wrapped(str(data["competencies"]), LEFT, "Lato", 10, CONTENT_W, 13.5)
    doc.save()
    return path


def main() -> None:
    en = build_resume(EN)
    print(f"Wrote {en}")


if __name__ == "__main__":
    main()
