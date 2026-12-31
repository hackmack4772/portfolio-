'''Generate the public fallback resume from the versioned portfolio facts.

Run from the repository root with Python 3 and reportlab installed.
Review employment dates, metrics and contact details before release.
'''
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable
from xml.sax.saxutils import escape
from pathlib import Path
import json, subprocess

profile=json.loads(subprocess.check_output(['node','--input-type=module','-e','import {PROFILE} from "./src/data/profile.js"; console.log(JSON.stringify(PROFILE))'],text=True))
output=Path('src/Assets/resume.pdf')
navy=colors.HexColor('#17231d'); green=colors.HexColor('#176644'); muted=colors.HexColor('#40534a')
styles={
 'name':ParagraphStyle('name',fontName='Helvetica-Bold',fontSize=23,leading=27,textColor=navy,spaceAfter=4),
 'role':ParagraphStyle('role',fontName='Helvetica-Bold',fontSize=11,leading=14,textColor=green,spaceAfter=4),
 'contact':ParagraphStyle('contact',fontName='Helvetica',fontSize=9,leading=12,textColor=muted,spaceAfter=6),
 'heading':ParagraphStyle('heading',fontName='Helvetica-Bold',fontSize=11,leading=14,textColor=green,spaceBefore=9,spaceAfter=4),
 'body':ParagraphStyle('body',fontName='Helvetica',fontSize=9.5,leading=12.3,textColor=navy,spaceAfter=4),
 'job':ParagraphStyle('job',fontName='Helvetica-Bold',fontSize=10,leading=13,textColor=navy,spaceBefore=5,spaceAfter=3),
 'bullet':ParagraphStyle('bullet',fontName='Helvetica',fontSize=9.5,leading=12.3,textColor=navy,leftIndent=10,firstLineIndent=-10,spaceAfter=3),
}
flow=[]
def add(key,value):flow.append(Paragraph(value,styles[key]))
def h(value):add('heading',value.upper());flow.append(HRFlowable(width='100%',thickness=.5,color=colors.HexColor('#b9cdc2'),spaceAfter=4))
def bullet(value):add('bullet','- '+escape(value))
add('name',escape(profile['about']['name']));add('role','Software Engineer | Backend &amp; Full-Stack')
add('contact','Bengaluru, India &nbsp; | &nbsp; <link href="mailto:loneaamir6@gmail.com">loneaamir6@gmail.com</link> &nbsp; | &nbsp; +91 95965 81274')
add('contact','<link href="https://hackmack.vercel.app">hackmack.vercel.app</link> &nbsp; | &nbsp; <link href="https://github.com/hackmack4772">github.com/hackmack4772</link> &nbsp; | &nbsp; <link href="https://www.linkedin.com/in/aamir-saleem-lone/">LinkedIn</link>')
h('Professional summary');add('body','Software Engineer building enterprise web applications and distributed systems. Experience with loyalty platforms, high-throughput APIs, authorization, frontend modernization, real-time streaming and production support.')
h('Experience');add('job','Software Engineer | Comviva, Bengaluru | Oct 2025 - Present')
bullet('Develop enterprise loyalty platform capabilities serving 1M+ users across 15-20 microservices, including campaigns, product catalogues, tiers, milestones and referral systems.')
bullet('Designed enterprise role-based access control across approximately 90 APIs and built automated authorization validation, reducing manual verification.')
bullet('Modernized a legacy PWA to React 19, Vite and TypeScript; contribute to REST APIs, LLD/HLD, UAT, hotfixes, SQL optimization and Kafka/Redis debugging.')
add('job','Full Stack Developer | Shine Dezign Infonet, Chandigarh, India | Jan 2023 - Sep 2025')
bullet('Designed and maintained REST APIs and production web applications for CRM, healthcare, education and real-time streaming using Node.js, Express, Laravel, Lumen, MongoDB and MySQL.')
bullet('Delivered Nginx RTMP-to-HLS live streaming, Zoom SDK meetings, CRM content/template modules and dynamic survey workflows; used Docker, AWS and CI/CD.')
add('job','Full Stack Intern | Shine Dezign Infonet, Chandigarh, India | Sep 2022 - Dec 2022')
bullet('Built testing tools and healthcare features using React, Laravel Blade, MySQL and MongoDB.')
h('Technical skills')
add('body','<b>Backend:</b> Node.js, Express.js, FeathersJS, TypeScript, GraphQL, REST APIs, Laravel, microservices')
add('body','<b>Frontend:</b> React, React Native, Redux, Vite, Tailwind CSS &nbsp; <b>Data:</b> PostgreSQL, MongoDB, MySQL, Redis, Kafka, Camunda BPM')
add('body','<b>Security &amp; infrastructure:</b> RBAC, JWT, WebRTC, Socket.IO, Nginx RTMP/HLS, Docker, AWS, Kubernetes, CI/CD, Git')
h('Selected projects')
bullet('Enterprise Loyalty Platform: campaign, rewards, referral and personalized notification services with RBAC and authorization testing.')
bullet('Syki: React marketing and moderation dashboard, React Native client and Node.js/MongoDB REST backend for anonymous social networking.')
bullet('Rive Streaming Platform: RTMP ingestion, Nginx HLS conversion and React playback.')
h('Education');add('body','<b>Master of Computer Applications (MCA)</b> | SVIET | 2023 - 2025 &nbsp; | &nbsp; <b>BCA</b> | RIMT University | 2019 - 2022, CGPA 9.08/10')
SimpleDocTemplate(str(output),pagesize=A4,leftMargin=40,rightMargin=40,topMargin=32,bottomMargin=32,title='Aamir Saleem Lone - Software Engineer Resume',author='Aamir Saleem Lone').build(flow)
print(output)
