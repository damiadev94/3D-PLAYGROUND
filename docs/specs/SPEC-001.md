\# SPEC DE IMPLEMENTACIÓN — 3D EXPERIENCE PLAYGROUND



\## 1. Objetivo



Crear un entorno independiente de experimentación y desarrollo de experiencias web 3D, denominado \*\*3D Experience Playground\*\*.



El proyecto será un laboratorio técnico y creativo para explorar, desarrollar, comparar y validar distintas técnicas de diseño y programación 3D aplicadas a experiencias web.



No se busca desarrollar un sitio web comercial ni una landing page completa.



El objetivo es disponer de una infraestructura reutilizable donde podamos construir escenas, secciones y componentes experimentales de manera aislada, probar distintas técnicas de rendering, animación y composición, y evaluar sus resultados.



El entorno debe quedar preparado para incorporar progresivamente nuevos experimentos sin tener que modificar su arquitectura central.



\## 2. Contexto y separación de proyectos



Este proyecto forma parte de un ecosistema de tres espacios independientes:



1\. \*\*Creative Web Lab:\*\* metodología, agentes, skills, estándares y documentación.

2\. \*\*Web Projects:\*\* proyectos web reales y sus implementaciones.

3\. \*\*3D Experience Playground:\*\* experimentación técnica y visual con experiencias 3D.



El Playground debe funcionar de manera autónoma.



Restricciones:



\- No crear el Playground dentro del repositorio Creative Web Lab.

\- No modificar Creative Web Lab.

\- No modificar proyectos web existentes.

\- No establecer dependencias obligatorias entre los tres espacios.

\- No copiar indiscriminadamente archivos o configuraciones de otros repositorios.

\- Adoptar principios compatibles con Creative Web Lab: modularidad, trazabilidad, documentación, validación y control humano.

\- Mantener la posibilidad de transferir conocimientos y componentes validados a otros proyectos.



Antes de comenzar, inspeccionar el directorio de trabajo y sus directorios superiores para identificar la ubicación adecuada.



La ubicación prevista es un directorio independiente, al mismo nivel que Creative Web Lab y Web Projects, siempre que la estructura existente lo permita.



Si no es posible determinar inequívocamente dónde crear el proyecto, solicitar confirmación antes de modificar archivos.



\## 3. Principios de arquitectura



El sistema debe cumplir los siguientes principios:



\### 3.1 Modularidad



Cada experimento debe poder desarrollarse y modificarse sin introducir dependencias innecesarias en otros experimentos.



\### 3.2 Reutilización



Las funcionalidades comunes deben implementarse como componentes, hooks, utilidades o módulos compartidos cuando exista una necesidad real de reutilización.



No abstraer prematuramente.



\### 3.3 Experimentación controlada



Cada experimento debe tener:



\- Identificador único.

\- Nombre.

\- Objetivo.

\- Descripción técnica.

\- Tecnologías utilizadas.

\- Estado de desarrollo.

\- Criterios de validación.

\- Documentación de resultados.



\### 3.4 Independencia visual



Cada experimento puede tener una dirección artística, composición, paleta, iluminación y comportamiento diferentes.



El Playground no debe imponer una identidad visual única a todos los experimentos.



\### 3.5 Rendimiento



Las escenas deben considerar:



\- Carga de recursos.

\- Complejidad geométrica.

\- Cantidad de polígonos.

\- Cantidad de draw calls.

\- Texturas.

\- Uso de memoria.

\- FPS.

\- Comportamiento en dispositivos de distintas capacidades.



\### 3.6 Progressive enhancement



La experiencia 3D no debe comprometer la navegación, el contenido ni la accesibilidad básica.



Los elementos semánticos, textos, enlaces y controles deben permanecer en HTML siempre que corresponda.



Contemplar alternativas para dispositivos que no puedan ejecutar correctamente WebGL.



\### 3.7 Trazabilidad



Las decisiones arquitectónicas relevantes deben documentarse.



No modificar decisiones estructurales importantes sin registrar su justificación.



\---



\# 4. Stack tecnológico



Investigar y verificar las versiones estables y compatibles antes de instalar dependencias.



Utilizar documentación oficial como fuente primaria.



\## 4.1 Framework



\- Next.js.

\- React.

\- TypeScript.

\- App Router.



\## 4.2 Rendering 3D



\- Three.js.

\- React Three Fiber.

\- @react-three/drei.



\## 4.3 Motion design



\- GSAP.

\- ScrollTrigger.

\- @gsap/react.



Las animaciones deben poder combinarse con el ciclo de renderizado de React Three Fiber sin producir conflictos de actualización o rendimiento.



Evaluar las responsabilidades de cada herramienta:



\- GSAP: timelines, secuencias, transiciones y animaciones complejas.

\- ScrollTrigger: sincronización entre scroll y animación.

\- React Three Fiber: composición y ciclo de vida de escenas 3D.

\- Three.js: funcionalidades de bajo nivel cuando sean necesarias.



Evitar implementar la misma responsabilidad en múltiples herramientas.



\## 4.4 Testing y validación



\- Playwright para pruebas de navegador y validación visual.

\- TypeScript para control de tipos.

\- ESLint para análisis estático.



No incorporar frameworks adicionales de testing hasta que exista una necesidad concreta.



\## 4.5 Dependencias opcionales



No instalar inicialmente:



\- Motor de física.

\- Sistemas de partículas externos.

\- Postprocessing avanzado.

\- Shaders frameworks.

\- Bibliotecas de animación adicionales.

\- Motores de rendering alternativos.

\- Dependencias de UI innecesarias.



Cuando un experimento requiera alguna de estas capacidades, evaluar primero si Three.js o las dependencias existentes pueden resolverlo.



Documentar y justificar cualquier nueva dependencia.



\## 4.6 Gestión de paquetes



Inspeccionar el entorno y utilizar el gestor de paquetes disponible.



Preferencia:



1\. pnpm.

2\. npm.



Fijar versiones de dependencias y generar el lockfile correspondiente.



No utilizar versiones experimentales o prerelease salvo que exista una justificación documentada.



\---



\# 5. Estructura del proyecto



Crear una estructura modular equivalente a la siguiente:



```text

3d-experience-playground/

│

├── CLAUDE.md

├── README.md

├── package.json

├── pnpm-lock.yaml

├── next.config.ts

├── tsconfig.json

├── eslint.config.mjs

├── .gitignore

│

├── .claude/

│   ├── agents/

│   │   ├── 3d-experience-architect.md

│   │   ├── scene-developer.md

│   │   ├── motion-engineer.md

│   │   └── visual-qa.md

│   │

│   └── skills/

│       ├── threejs-fundamentals/

│       │   └── SKILL.md

│       ├── r3f-development/

│       │   └── SKILL.md

│       ├── motion-design/

│       │   └── SKILL.md

│       ├── scroll-experiences/

│       │   └── SKILL.md

│       ├── shader-development/

│       │   └── SKILL.md

│       ├── 3d-asset-pipeline/

│       │   └── SKILL.md

│       └── visual-qa/

│           └── SKILL.md

│

├── docs/

│   ├── architecture/

│   │   ├── system-overview.md

│   │   ├── technical-stack.md

│   │   └── experiment-architecture.md

│   │

│   ├── standards/

│   │   ├── coding-standards.md

│   │   ├── 3d-performance.md

│   │   ├── accessibility.md

│   │   └── asset-management.md

│   │

│   ├── decisions/

│   │   └── decision-register.md

│   │

│   └── evaluations/

│       ├── evaluation-standard.md

│       └── reports/

│

├── public/

│   ├── models/

│   ├── textures/

│   ├── images/

│   └── fonts/

│

└── src/

&#x20;   ├── app/

&#x20;   │   ├── layout.tsx

&#x20;   │   ├── page.tsx

&#x20;   │   ├── globals.css

&#x20;   │   │

&#x20;   │   └── experiments/

&#x20;   │       ├── 01-3d-fundamentals/

&#x20;   │       ├── 02-materials-lighting/

&#x20;   │       ├── 03-camera-animation/

&#x20;   │       ├── 04-scroll-animation/

&#x20;   │       ├── 05-particles-shaders/

&#x20;   │       ├── 06-scene-transitions/

&#x20;   │       ├── 07-product-showcase/

&#x20;   │       └── 08-cinematic-storytelling/

&#x20;   │

&#x20;   ├── components/

&#x20;   │   ├── layout/

&#x20;   │   ├── ui/

&#x20;   │   ├── canvas/

&#x20;   │   └── 3d/

&#x20;   │

&#x20;   ├── scenes/

&#x20;   │   ├── objects/

&#x20;   │   ├── environments/

&#x20;   │   ├── lighting/

&#x20;   │   ├── cameras/

&#x20;   │   └── effects/

&#x20;   │

&#x20;   ├── hooks/

&#x20;   ├── lib/

&#x20;   │   ├── three/

&#x20;   │   ├── gsap/

&#x20;   │   └── utils/

&#x20;   │

&#x20;   ├── types/

&#x20;   │

&#x20;   └── data/

&#x20;       └── experiments.ts

```



La estructura es una referencia arquitectónica, no una obligación de crear directorios vacíos.



Crear únicamente los directorios que tengan una función concreta.



Se pueden ajustar nombres o ubicaciones si la arquitectura final lo justifica, pero documentar cualquier desviación importante.



\---



\# 6. Sistema de experimentos



El Playground debe tener una página principal que funcione como índice de experimentos.



Cada experimento debe ser accesible mediante una ruta independiente.



Ejemplos:



\- `/experiments/01-3d-fundamentals`

\- `/experiments/02-materials-lighting`

\- `/experiments/03-camera-animation`

\- `/experiments/04-scroll-animation`

\- `/experiments/05-particles-shaders`

\- `/experiments/06-scene-transitions`

\- `/experiments/07-product-showcase`

\- `/experiments/08-cinematic-storytelling`



\## 6.1 Índice de experimentos



Crear una página principal que permita:



\- Visualizar todos los experimentos.

\- Identificar su estado.

\- Acceder a cada uno.

\- Consultar una breve descripción.

\- Diferenciar experimentos planificados, en desarrollo y validados.



Crear un registro central de experimentos en `src/data/experiments.ts`.



Evitar mantener manualmente información duplicada en distintos lugares.



\## 6.2 Plantilla de experimento



Establecer una estructura reutilizable para los experimentos.



Cada experimento debería incluir:



\- Identificador.

\- Título.

\- Objetivo.

\- Descripción.

\- Tecnologías.

\- Implementación.

\- Resultado esperado.

\- Criterios de evaluación.



Los experimentos pueden incorporar controles interactivos cuando sean útiles para estudiar una técnica.



Por ejemplo:



\- Modificar intensidad de iluminación.

\- Cambiar materiales.

\- Alterar la posición de cámara.

\- Controlar velocidad de animación.

\- Modificar parámetros de partículas.

\- Comparar técnicas de rendering.



No forzar controles artificiales en todos los experimentos.



\## 6.3 Aislamiento



Los experimentos no deben compartir estado mutable de manera accidental.



Cada escena debe gestionar correctamente:



\- Creación de recursos.

\- Montaje y desmontaje.

\- Animaciones.

\- Event listeners.

\- Limpieza de geometrías, materiales y texturas cuando corresponda.



No permitir que una escena genere fugas de memoria o afecte el comportamiento de otras.



\---



\# 7. Experimentos iniciales



Crear los ocho espacios iniciales con una implementación mínima funcional que demuestre el propósito de cada uno.



No desarrollar ocho experiencias cinematográficas completas durante la inicialización.



El objetivo de esta primera fase es construir el entorno y comprobar que las herramientas funcionan.



\## EXP-001 — 3D Fundamentals



Objetivo:



Estudiar los fundamentos de Three.js y React Three Fiber.



Incluir:



\- Geometrías básicas.

\- Objetos 3D.

\- Materiales.

\- Iluminación.

\- Cámara.

\- OrbitControls.

\- Modelos GLB, si hay un asset apropiado disponible.



\## EXP-002 — Materials \& Lighting



Objetivo:



Experimentar con materiales e iluminación.



Incluir:



\- MeshStandardMaterial.

\- MeshPhysicalMaterial.

\- Roughness.

\- Metalness.

\- Environment maps.

\- Luces direccionales.

\- Luces puntuales.

\- Sombras.

\- Diferentes configuraciones visuales.



\## EXP-003 — Camera Animation



Objetivo:



Explorar movimientos cinematográficos de cámara.



Incluir:



\- Camera movement.

\- Camera transitions.

\- Orbit.

\- Dolly.

\- Zoom.

\- Tracking.

\- Animaciones entre puntos de interés.



\## EXP-004 — Scroll Animation



Objetivo:



Experimentar con experiencias controladas por scroll.



Incluir:



\- GSAP.

\- ScrollTrigger.

\- Timelines.

\- Scroll progress.

\- Pinning.

\- Camera movement.

\- Sincronización de animaciones 3D y HTML.



Este experimento debe estudiar cómo construir una experiencia narrativa donde el scroll controla la evolución de una escena.



\## EXP-005 — Particles \& Shaders



Objetivo:



Explorar efectos visuales avanzados.



Incluir:



\- Sistemas de partículas.

\- BufferGeometry.

\- Points.

\- ShaderMaterial.

\- Vertex shaders.

\- Fragment shaders.

\- Movimiento procedural.



\## EXP-006 — Scene Transitions



Objetivo:



Estudiar transiciones entre escenas.



Incluir:



\- Cambios de cámara.

\- Transiciones de iluminación.

\- Aparición y desaparición de objetos.

\- Morphing cuando sea apropiado.

\- Transiciones sincronizadas mediante GSAP.



\## EXP-007 — Product Showcase



Objetivo:



Desarrollar una escena de presentación de producto.



Incluir:



\- Producto central.

\- Iluminación de estudio.

\- Materiales realistas.

\- Cámara cinematográfica.

\- Rotación controlada.

\- Animaciones de presentación.

\- Integración de textos HTML.



\## EXP-008 — Cinematic Storytelling



Objetivo:



Explorar narrativa visual mediante escenas 3D.



Incluir:



\- Escenarios.

\- Objetos.

\- Composición.

\- Iluminación.

\- Cámara.

\- Movimiento.

\- Secuencias.

\- Animaciones sincronizadas con scroll.



Debe funcionar como experimento integrador de las técnicas anteriores.



\---



\# 8. Agentes especializados



Crear cuatro agentes locales de Claude Code.



Cada agente debe tener una responsabilidad concreta, instrucciones claras y permisos mínimos.



No crear agentes genéricos que simplemente describan su especialidad.



Los agentes deben producir resultados concretos y colaborar mediante entregables verificables.



\## 8.1 3D Experience Architect



Archivo:



`.claude/agents/3d-experience-architect.md`



Responsabilidad:



Diseñar la arquitectura técnica y visual de experiencias 3D.



Tareas:



\- Analizar requerimientos.

\- Definir estructura de escenas.

\- Seleccionar tecnologías.

\- Diseñar composición espacial.

\- Definir cámaras.

\- Diseñar jerarquías de objetos.

\- Determinar estrategias de rendering.

\- Identificar riesgos técnicos.

\- Establecer criterios de rendimiento.



Debe priorizar soluciones simples y escalables.



No debe implementar indiscriminadamente toda la escena.



Skill principal:



`threejs-fundamentals`



Skills complementarias:



`r3f-development`



\## 8.2 Scene Developer



Archivo:



`.claude/agents/scene-developer.md`



Responsabilidad:



Implementar escenas y componentes 3D.



Tareas:



\- Desarrollar componentes R3F.

\- Implementar geometrías.

\- Configurar materiales.

\- Crear iluminación.

\- Integrar modelos.

\- Construir escenas.

\- Gestionar recursos.

\- Implementar interacciones.

\- Resolver errores de rendering.



Debe respetar la arquitectura definida.



Skills:



\- `threejs-fundamentals`

\- `r3f-development`

\- `3d-asset-pipeline`

\- `shader-development`



\## 8.3 Motion Engineer



Archivo:



`.claude/agents/motion-engineer.md`



Responsabilidad:



Implementar animaciones y sistemas de movimiento.



Tareas:



\- Diseñar timelines.

\- Implementar GSAP.

\- Configurar ScrollTrigger.

\- Animar cámaras.

\- Sincronizar escenas.

\- Crear transiciones.

\- Coordinar animaciones HTML y WebGL.

\- Gestionar limpieza de animaciones y eventos.



Debe evitar conflictos entre el ciclo de renderizado de React y las actualizaciones de GSAP.



Skills:



\- `motion-design`

\- `scroll-experiences`

\- `r3f-development`



\## 8.4 Visual QA



Archivo:



`.claude/agents/visual-qa.md`



Responsabilidad:



Auditar la calidad visual, técnica y funcional.



Tareas:



\- Inspeccionar escenas.

\- Verificar rendering.

\- Detectar errores visuales.

\- Comprobar responsive behavior.

\- Evaluar rendimiento.

\- Identificar problemas de accesibilidad.

\- Revisar carga de assets.

\- Detectar errores de consola.

\- Documentar problemas.

\- Proponer correcciones.



No debe modificar automáticamente decisiones creativas o arquitectónicas.



Debe generar informes de auditoría con hallazgos, severidad, evidencia y recomendaciones.



Skills:



\- `visual-qa`

\- `threejs-fundamentals`

\- `r3f-development`

\- `motion-design`



\## 8.5 Reglas de los agentes



Todos los agentes deben:



\- Tener frontmatter válido para Claude Code.

\- Declarar explícitamente las skills que necesitan mediante el campo `skills`, utilizando los nombres reales de las skills creadas.

\- Tener descripciones que permitan invocarlos correctamente.

\- Utilizar permisos mínimos.

\- Evitar duplicar instrucciones globales.

\- Consultar `CLAUDE.md` y la documentación pertinente.

\- No inventar resultados de pruebas.

\- Documentar limitaciones y supuestos.



No otorgar permisos de ejecución de comandos a todos los agentes por comodidad.



Justificar cualquier permiso adicional.



\---



\# 9. Skills especializadas



Crear siete skills locales.



Cada skill debe contener instrucciones operativas, no solamente definiciones conceptuales.



Utilizar el formato de skills compatible con Claude Code.



Cada `SKILL.md` debe incluir:



\- Frontmatter válido.

\- Nombre.

\- Descripción precisa.

\- Cuándo utilizarla.

\- Procedimiento de trabajo.

\- Buenas prácticas.

\- Errores frecuentes.

\- Criterios de validación.

\- Referencias adicionales cuando sean necesarias.



\## 9.1 threejs-fundamentals



Fundamentos de Three.js:



\- Scene.

\- Camera.

\- Renderer.

\- Geometry.

\- Material.

\- Mesh.

\- Lighting.

\- Shadows.

\- Textures.

\- Environment.

\- Object hierarchy.



\## 9.2 r3f-development



Desarrollo con React Three Fiber:



\- Canvas.

\- Components.

\- Hooks.

\- useFrame.

\- useThree.

\- Event handling.

\- Resource management.

\- Suspense.

\- Performance.

\- Integration with React.



\## 9.3 motion-design



Animación web:



\- GSAP.

\- Timelines.

\- Easing.

\- Stagger.

\- Transitions.

\- Camera animation.

\- Object animation.

\- Synchronization.

\- Cleanup.



\## 9.4 scroll-experiences



Experiencias controladas por scroll:



\- ScrollTrigger.

\- Pinning.

\- Scrubbing.

\- Scroll progress.

\- Timeline synchronization.

\- Camera choreography.

\- Section transitions.

\- HTML and WebGL synchronization.

\- Responsive scroll behavior.



\## 9.5 shader-development



Desarrollo de shaders:



\- GLSL.

\- ShaderMaterial.

\- Uniforms.

\- Attributes.

\- Vertex shaders.

\- Fragment shaders.

\- Procedural effects.

\- Performance considerations.



\## 9.6 3d-asset-pipeline



Producción e integración de assets:



\- GLTF.

\- GLB.

\- Blender export considerations.

\- Texture optimization.

\- Draco.

\- KTX2 cuando corresponda.

\- Model optimization.

\- Asset organization.

\- Licensing and attribution.



No asumir que todos los proyectos necesitan Blender o herramientas externas.



\## 9.7 visual-qa



Auditoría de experiencias 3D:



\- Visual consistency.

\- Rendering issues.

\- Performance.

\- Responsiveness.

\- Browser compatibility.

\- Accessibility.

\- Loading behavior.

\- Memory management.

\- Animation quality.



Las skills deben ser suficientemente específicas para que los agentes puedan utilizarlas de manera consistente.



No duplicar documentación extensa entre skills. Cuando una referencia compartida sea útil, crear archivos de referencia dentro de la propia skill.



\---



\# 10. CLAUDE.md



Crear un `CLAUDE.md` en la raíz.



Debe funcionar como documento de instrucciones globales del proyecto.



Incluir:



\## Identidad del proyecto



Qué es 3D Experience Playground y para qué existe.



\## Objetivo



Experimentar y validar técnicas para construir experiencias web 3D.



\## Arquitectura



Explicar la estructura y responsabilidades de cada directorio.



\## Stack



Describir las tecnologías principales y sus responsabilidades.



\## Reglas de desarrollo



\- TypeScript.

\- Componentes modulares.

\- Separación de responsabilidades.

\- Evitar dependencias innecesarias.

\- Evitar abstracciones prematuras.

\- No modificar experimentos ajenos sin necesidad.

\- Respetar convenciones de nombres.

\- Mantener componentes reutilizables cuando corresponda.



\## Reglas de Three.js y R3F



\- Gestionar correctamente recursos.

\- Evitar recreaciones innecesarias.

\- Optimizar geometrías y materiales.

\- Controlar el uso de useFrame.

\- Evitar actualizaciones React innecesarias en cada frame.

\- Utilizar Suspense cuando corresponda.

\- Controlar la carga de modelos y texturas.



\## Reglas de animación



\- Gestionar correctamente el ciclo de vida de GSAP.

\- Limpiar timelines y ScrollTriggers.

\- Evitar conflictos entre GSAP y React.

\- Considerar responsive behavior.

\- Respetar prefers-reduced-motion.



\## Proceso de trabajo



Antes de implementar:



1\. Comprender el objetivo.

2\. Identificar el experimento afectado.

3\. Consultar documentación.

4\. Definir la solución.

5\. Identificar riesgos.

6\. Implementar.

7\. Validar.

8\. Documentar.



Para cambios arquitectónicos importantes, presentar la propuesta y esperar aprobación.



\## Validación obligatoria



Antes de considerar una implementación terminada:



\- Ejecutar lint.

\- Ejecutar typecheck.

\- Ejecutar build.

\- Verificar funcionamiento en navegador.

\- Revisar errores de consola.

\- Comprobar la experiencia visual.

\- Documentar problemas pendientes.



\## Uso de agentes



Explicar cuándo utilizar cada agente y cómo deben colaborar.



\## Uso de skills



Indicar qué skills existen y en qué situaciones deben cargarse.



No convertir `CLAUDE.md` en una enciclopedia. Mantenerlo como documento operativo y derivar los detalles técnicos a `docs/` y las skills.



\---



\# 11. Documentación técnica



Crear la documentación necesaria.



\## 11.1 system-overview.md



Explicar:



\- Objetivo.

\- Arquitectura.

\- Componentes principales.

\- Flujo de trabajo.

\- Relación entre experimentos y recursos compartidos.



\## 11.2 technical-stack.md



Documentar:



\- Framework.

\- Dependencias.

\- Versiones.

\- Responsabilidades.

\- Justificación de selección.

\- Alternativas descartadas cuando sea relevante.



\## 11.3 experiment-architecture.md



Explicar:



\- Cómo crear un experimento.

\- Cómo registrar una nueva ruta.

\- Cómo reutilizar componentes.

\- Cómo aislar escenas.

\- Cómo documentar resultados.



\## 11.4 coding-standards.md



Definir convenciones de desarrollo.



\## 11.5 3d-performance.md



Definir criterios de rendimiento.



Considerar:



\- FPS.

\- Draw calls.

\- Geometría.

\- Texturas.

\- Memoria.

\- Carga.

\- DPR.

\- Shadows.

\- Postprocessing.

\- Lazy loading.

\- Dispositivos móviles.



No imponer umbrales arbitrarios sin considerar el tipo de experiencia y el dispositivo.



\## 11.6 accessibility.md



Definir criterios mínimos:



\- Navegación HTML.

\- Contenido semántico.

\- Controles accesibles.

\- Contraste.

\- Alternativas a interacciones exclusivamente visuales.

\- prefers-reduced-motion.

\- Fallbacks cuando WebGL no esté disponible.



\## 11.7 asset-management.md



Definir:



\- Organización.

\- Formatos.

\- Nomenclatura.

\- Optimización.

\- Licencias.

\- Atribuciones.

\- Procedimientos de importación.



\## 11.8 decision-register.md



Registrar decisiones técnicas relevantes con:



\- ID.

\- Fecha.

\- Decisión.

\- Contexto.

\- Alternativas.

\- Justificación.

\- Consecuencias.

\- Estado.



\---



\# 12. Diseño visual del Playground



La página principal debe ser funcional, pero también representar el carácter experimental del entorno.



Dirección visual sugerida:



\- Dark interface.

\- Estética técnica/editorial.

\- Tipografía clara.

\- Jerarquía visual fuerte.

\- Navegación sencilla.

\- Tarjetas o módulos de experimentos.

\- Estados claramente identificables.

\- Espacio para previews visuales.



No construir una interfaz compleja innecesariamente.



La página principal debe priorizar la exploración rápida de los experimentos.



Cada experimento debe poder tener una interfaz visual completamente independiente.



No imponer la estética del índice a las escenas 3D.



\---



\# 13. Testing y validación



Configurar Playwright para validar la aplicación en navegador.



Crear pruebas iniciales para:



1\. Carga de la página principal.

2\. Navegación a los ocho experimentos.

3\. Ausencia de errores críticos de JavaScript.

4\. Renderizado de los Canvas cuando corresponda.

5\. Comportamiento básico de navegación.

6\. Fallback de errores de carga cuando sea posible.



Crear una guía de validación visual para futuras escenas.



No afirmar que una escena funciona correctamente solamente porque compila.



Distinguir entre:



\- Validación estática.

\- Validación de build.

\- Validación funcional.

\- Validación visual.

\- Validación de rendimiento.



Cuando una validación no pueda ejecutarse, declararlo explícitamente.



\---



\# 14. Git y configuración



Inicializar Git si el directorio no pertenece ya a otro repositorio.



Crear un `.gitignore` adecuado para Next.js, Node.js y herramientas locales.



No versionar:



\- node\_modules.

\- Build artifacts.

\- Archivos temporales.

\- Credenciales.

\- Variables de entorno locales.

\- Configuraciones personales de Claude Code.



Crear un `.env.example` únicamente si existen variables de entorno necesarias.



No crear credenciales ficticias.



No crear ni instalar configuraciones MCP.



No incorporar servidores MCP externos durante esta fase.



\---



\# 15. Seguridad y gobernanza



\- No ejecutar scripts externos sin revisar su procedencia y contenido.

\- No instalar paquetes desconocidos sin evaluar su mantenimiento y licencia.

\- No introducir credenciales en el repositorio.

\- No descargar assets sin comprobar sus derechos de uso.

\- No utilizar recursos de terceros sin registrar su origen cuando corresponda.

\- No conceder permisos excesivos a agentes.

\- No modificar configuraciones globales del usuario.

\- No alterar otros repositorios.



Cualquier dependencia externa nueva debe tener una justificación técnica.



\---



\# 16. Fases de implementación



Ejecutar el trabajo en fases.



\## FASE 0 — Inspección



\- Inspeccionar el directorio de trabajo.

\- Identificar los repositorios existentes.

\- Determinar la ubicación del Playground.

\- Comprobar Node.js y gestores de paquetes.

\- Verificar compatibilidad de dependencias.

\- Consultar documentación oficial.



Entregable: informe breve de inspección y decisiones técnicas.



Si la ubicación es ambigua, detenerse y consultar.



\## FASE 1 — Arquitectura y setup



\- Crear el proyecto Next.js.

\- Configurar TypeScript.

\- Instalar dependencias.

\- Configurar ESLint.

\- Configurar Playwright.

\- Crear estructura.

\- Inicializar Git cuando corresponda.



Entregable: aplicación base funcional.



\## FASE 2 — Infraestructura experimental



\- Crear índice.

\- Crear sistema de registro de experimentos.

\- Crear plantilla de experimentos.

\- Configurar rutas.

\- Crear componentes compartidos.

\- Configurar Canvas.

\- Implementar manejo básico de errores.



Entregable: navegación funcional entre los ocho experimentos.



\## FASE 3 — Experimentos iniciales



Implementar una demostración funcional de cada experimento.



Priorizar:



\- Funcionamiento.

\- Aislamiento.

\- Claridad técnica.

\- Reutilización.

\- Facilidad de modificación.



No perseguir todavía calidad cinematográfica final.



\## FASE 4 — Sistema de agentes y skills



Crear:



\- Cuatro agentes.

\- Siete skills.

\- CLAUDE.md.

\- Reglas de permisos.

\- Referencias técnicas.



Verificar compatibilidad con la documentación oficial vigente de Claude Code.



No asumir que un agente carga una skill simplemente porque se la menciona en su descripción: configurar explícitamente las relaciones y comprobar que sean válidas.



\## FASE 5 — Documentación y evaluación



Crear la documentación técnica.



Definir criterios de evaluación para:



\- Calidad visual.

\- Calidad técnica.

\- Rendimiento.

\- Responsive.

\- Accesibilidad.

\- Reutilización.



Crear un formato de informe de evaluación.



\## FASE 6 — Auditoría final



Revisar el proyecto completo.



Comprobar:



\- Estructura.

\- Dependencias.

\- Scripts.

\- Rutas.

\- Componentes.

\- Agentes.

\- Skills.

\- Documentación.

\- Configuración.

\- Seguridad.

\- Testing.



Ejecutar lint, typecheck, build y pruebas de navegador.



Corregir los errores encontrados dentro del alcance aprobado.



\---



\# 17. Criterios de aceptación



El proyecto se considerará creado cuando cumpla estas condiciones:



\### Infraestructura



\- Aplicación Next.js funcional.

\- TypeScript configurado.

\- Three.js integrado.

\- React Three Fiber integrado.

\- Drei integrado.

\- GSAP y ScrollTrigger funcionando.

\- Playwright configurado.

\- Dependencias documentadas.



\### Experimentos



\- Ocho rutas disponibles.

\- Ocho demostraciones funcionales.

\- Escenas aisladas.

\- Índice centralizado.

\- Navegación funcional.



\### Claude Code



\- CLAUDE.md creado.

\- Cuatro agentes creados.

\- Siete skills creadas.

\- Relaciones agente-skill explícitas.

\- Permisos mínimos.

\- Frontmatter validado.



\### Documentación



\- Arquitectura documentada.

\- Stack documentado.

\- Estándares definidos.

\- Decisiones registradas.

\- Evaluación documentada.



\### Calidad



\- Lint sin errores.

\- Typecheck sin errores.

\- Build exitoso.

\- Pruebas iniciales ejecutadas.

\- Ausencia de errores críticos de consola en las rutas verificadas.

\- Limitaciones documentadas.



\---



\# 18. Informe final obligatorio



Al finalizar, presentar un informe con:



1\. Resumen de lo construido.

2\. Ubicación absoluta del proyecto.

3\. Estructura final.

4\. Stack y versiones instaladas.

5\. Dependencias y justificación.

6\. Agentes creados y responsabilidades.

7\. Skills creadas y responsabilidades.

8\. Experimentos implementados.

9\. Validaciones ejecutadas y resultados.

10\. Problemas encontrados.

11\. Decisiones pendientes.

12\. Recomendaciones para la siguiente fase.



Separar claramente:



\- Implementado.

\- Validado.

\- Parcialmente validado.

\- Pendiente.

\- No implementado.



No declarar como terminado ningún elemento que no haya sido comprobado.



\---



\# 19. Instrucción final de ejecución



Actuá como arquitecto de software y responsable de implementación del proyecto.



No te limites a proponer una estructura: construí el entorno completo definido en esta especificación.



Trabajá de manera autónoma dentro del alcance aprobado, pero no tomes decisiones que alteren otros repositorios o impliquen instalar herramientas externas no autorizadas.



Priorizá una arquitectura funcional, mantenible y preparada para crecer.



No agregues complejidad por anticipado.



Cuando encuentres una decisión técnica no especificada:



1\. Evaluá las alternativas.

2\. Elegí la solución más simple que cumpla el objetivo.

3\. Documentá la justificación.

4\. Solicitá aprobación si la decisión cambia significativamente la arquitectura, introduce riesgos o tiene consecuencias difíciles de revertir.



Al terminar, ejecutá la auditoría y entregá el informe final solicitado.

