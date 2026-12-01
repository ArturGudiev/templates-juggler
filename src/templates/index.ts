import { Template, TemplateNode } from "../types/template.interface.js";
import BOOTSTRAP_TEMPLATES from "./bootstrap.tempaltes.js";
import FLUTTER_TEMPLATES from "./mobile/flutter/flutter.templates.js";
import FLUTTER_STYLE_TEMPLATES from "./mobile/flutter/flutter-style.templates.js";
import FLUTTER_CONFIGURATION_TEMPLATES from "./mobile/flutter/flutter-configuration.templates.js";
import FLUTTER_HTTP_CLIENT_TEMPLATES from "./mobile/flutter/flutter-http-client.templates.js";
import FLUTTER_MATERIAL_TEMPLATES from "./mobile/flutter/flutter-material.templates.js";
import FLUTTER_LAYOUT_TEMPLATES from "./mobile/flutter/flutter-layout.templates.js";
import BASH_TEMPLATES from "./bash.templates.js";
import VUE_TEMPLATES from "./vue.tempaltes.js";
import GO_TEMPLATES from "./go/go.templates.js";
import GO_ENT_TEMPLATES from "./go/go_ent.templates.js";
import GO_GIN_TEMPLATES from "./go/go-gin.templates.js";
import GO_TESTIFY_TEMPLATES from "./go/testify.templates.js";
import MATERIAL_TEMPLATES from "./material.templates.js";
import FASTAPI_TEMPLATES from "./fastapi.templates.js";
import POSTGRESQL_TEMPLATES from "./postgresql.templates.js";
import HTML_TEMPLATES from "./html.templates.js";
import CHP_TEMPLATES from "./projects/chp.templates.js";
import CHP_FRONTEND_TEMPLATES from "./projects/chp-frontend.templates.js";
import ZALI_TEMPLATES from "./projects/zali.templates.js";
import TAILWIND_TEMPLATES from "./tailwind.templates.js";
import DASHBOARD_TEMPLATES from "./dash.templates.js"
import CSS_TEMPLATES from "./css.templates.js";
import NESTJS_TEMPLATES from "./js/nestjs.templates.js"
import POWERSHELL_TEMPLATES from "./powershell.templates.js"
import GIT_TEMPLATES from "./git.templates.js"
import LINUX_TEMPLATES from "./linux.templates.js"
import ANGULAR_TEMPLATES from "./js/angular.templates.js"
import DART_TEMPLATES from "./dart.templates.js"
import DATA_TEMPLATES from "./data.templates.js"
import DOCKER_TEMPLATES from "./docker.templates.js"
import SSH_TEMPLATES from "./network/ssh.templates.js"
import SWIFT_TEMPLATES from "./swift.templates.js"
import NETWORK_TEMPLATES from "./network.templates.js"
import PYTHON_TEMPLATES from "./python.templates.js"
import NEXTJS_TEMPLATES from "./frontend/nextjs/nextjs-templates.templates.js"
import REACT_TEMPLATES from "./js/react.templates.js"
import SPRING_BOOT_TEMPLATES from "./backend/java/spring-boot.templates.js"
import LINEAR_REGRESSION_TEMPLATES from "./ai/linear-regression.templates.js"
import PANDAS_TEMPLATES from "./ai/pandas.templates.js"

export const TEMPLATES_ROOT_SET: {[key: string]: Template[]} = {
    'Angular': ANGULAR_TEMPLATES,
    'Bash': BASH_TEMPLATES,
    'Bootstrap': BOOTSTRAP_TEMPLATES,
    'CHP': CHP_TEMPLATES,
    'CSS': CSS_TEMPLATES,
    'Dashbpard': DASHBOARD_TEMPLATES,
    'Dart': DART_TEMPLATES,
    'Data': DATA_TEMPLATES,
    'Docker': DOCKER_TEMPLATES,
    'FastAPI': FASTAPI_TEMPLATES,
    'Flutter': FLUTTER_TEMPLATES,
    'Flutter Style': FLUTTER_STYLE_TEMPLATES,
    'Git': GIT_TEMPLATES,
    'Go': GO_TEMPLATES,
    'Go Ent': GO_ENT_TEMPLATES,
    'Go-Gin': GO_GIN_TEMPLATES,
    'HTML': HTML_TEMPLATES,
    'Linux': LINUX_TEMPLATES,
    'Material': MATERIAL_TEMPLATES,
    'NestJS': NESTJS_TEMPLATES,
    'Next.js': NEXTJS_TEMPLATES,
    'Python': PYTHON_TEMPLATES,
    'PostgreSQL': POSTGRESQL_TEMPLATES,
    'PowerShell': POWERSHELL_TEMPLATES,
    'React': REACT_TEMPLATES,
    'Spring Boot': SPRING_BOOT_TEMPLATES,
    'SSH': SSH_TEMPLATES,
    'Swift': SWIFT_TEMPLATES,
    'Tailwind': TAILWIND_TEMPLATES,
    'Vue': VUE_TEMPLATES,
};

export const TEMPLATES_ROOT_NODE: TemplateNode = {
    name: 'Tempaltes Root',
    children: [
        {
            name: 'AI',
            children: [
                {
                    name: 'Linear Regression',
                    templates: LINEAR_REGRESSION_TEMPLATES,
                    aliases: ['linear-regression', 'linreg'],
                },
                {
                    name: 'Pandas',
                    templates: PANDAS_TEMPLATES,
                    aliases: ['pandas', 'pd'],
                },
            ],
        },
        {
            name: 'Angular',
            templates: ANGULAR_TEMPLATES,
        },
        {
            name: 'Backend',
            children: [
                {
                    name: 'Java',
                    children: [
                        {
                            name: 'Spring Boot',
                            templates: SPRING_BOOT_TEMPLATES,
                            aliases: ['spring', 'spring-boot'],
                        },
                    ],
                },
            ],
        },
        {
            name: 'Bash',
            templates: BASH_TEMPLATES,
        },
        {
            name: 'Bootstrap',
            templates: BOOTSTRAP_TEMPLATES,
        },
        {
            name: 'Projects',
            children: [
                {
                    name: 'Zali',
                    templates: ZALI_TEMPLATES,
                },
                {
                    name: 'CHP',
                    templates: CHP_TEMPLATES,
                    aliases: ['chp'],
                },
                {
                    name: 'CHP Frontend',
                    templates: CHP_FRONTEND_TEMPLATES,
                },
            ],
        },
        {
            name: 'CSS',
            templates: CSS_TEMPLATES,
        },
        {
            name: 'Dashbpard',
            templates: DASHBOARD_TEMPLATES,
        },
        {
            name: 'Dart',
            templates: DART_TEMPLATES,
        },
        {
            name: 'Data',
            templates: DATA_TEMPLATES,
        },
        {
            name: 'Docker',
            templates: DOCKER_TEMPLATES,
        },
        {
            name: 'FastAPI',
            templates: FASTAPI_TEMPLATES,
        },
        {
            name: 'Frontend',
            children: [
                {
                    name: 'Next.js',
                    templates: NEXTJS_TEMPLATES,
                    aliases: ['nextjs', 'next'],
                },
            ],
        },
        {
            name: 'Flutter',
            templates: FLUTTER_TEMPLATES,
            children: [
                {
                    name: 'Configuration',
                    templates: FLUTTER_CONFIGURATION_TEMPLATES,
                },
                {
                    name: 'HttpClient',
                    templates: FLUTTER_HTTP_CLIENT_TEMPLATES,
                    aliases: ['http-client', 'http'],
                },
                {
                    name: 'Material',
                    templates: FLUTTER_MATERIAL_TEMPLATES,
                    aliases: ['flutter-material'],
                },
                {
                    name: 'Layout',
                    templates: FLUTTER_LAYOUT_TEMPLATES,
                    aliases: ['flutter-layout'],
                },
            ],
        },
        {
            name: 'Flutter Style',
            templates: FLUTTER_STYLE_TEMPLATES,
            aliases: ['flutter-style'],
        },
        {
            name: 'Git',
            templates: GIT_TEMPLATES,
        },
        {
            name: 'Go',
            templates: GO_TEMPLATES,
            children: [
                {
                    name: 'Testify',
                    templates: GO_TESTIFY_TEMPLATES,
                    aliases: ['testify'],
                },
            ],
        },
        {
            name: 'Go Ent',
            templates: GO_ENT_TEMPLATES,
        },
        {
            name: 'Go-Gin',
            templates: GO_GIN_TEMPLATES,
        },
        {
            name: 'HTML',
            templates: HTML_TEMPLATES,
        },
        {
            name: 'Linux',
            templates: LINUX_TEMPLATES,
        },
        {
            name: 'Material',
            templates: MATERIAL_TEMPLATES,
        },
        {
            name: 'Network',
            templates: NETWORK_TEMPLATES,
        },
        {
            name: 'NestJS',
            templates: NESTJS_TEMPLATES,
        },
        {
            name: "Python",
            templates: PYTHON_TEMPLATES,
        },
        {
            name: 'PostgreSQL',
            templates: POSTGRESQL_TEMPLATES,
            aliases: ['postgres', 'postgresql', 'psql'],
        },
        {
            name: 'PowerShell',
            templates: POWERSHELL_TEMPLATES,
        },
        {
            name: 'React',
            templates: REACT_TEMPLATES,
            aliases: ['react'],
        },
        {
            name: 'SSH',
            templates: SSH_TEMPLATES,
        },
        {
            name: 'Swift',
            templates: SWIFT_TEMPLATES,
        },
        {
            name: 'Tailwind',
            templates: TAILWIND_TEMPLATES,
            aliases: ['tail'],
        },
        {
            name: 'Vue',
            templates: VUE_TEMPLATES,
        }        
    ],
};