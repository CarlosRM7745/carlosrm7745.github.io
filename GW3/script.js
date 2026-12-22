// ============================================================
// GRACIDA WORKOUT - JavaScript principal
// Sin librerías externas. Vanilla ES6+.
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

    // ========================================================
    // DATOS EXTENDIDOS DE PROGRAMAS (para el modal)
    // ========================================================
    const PROGRAMAS_DATA = {
        'CrossFit': {
            categoria: 'Fuerza y Alta Intensidad',
            intensidad: 'Alta',
            enfoque: 'Acondicionamiento total',
            imagen: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=800&q=80',
            alt: 'Atleta realizando entrenamiento CrossFit de alta intensidad',
            descripcionLarga:
                'CrossFit es nuestro programa insignia: un entrenamiento funcional constantemente variado que combina fuerza, gimnasia y resistencia metabólica. Cada sesión está diseñada con un estímulo específico y se adapta al nivel de cada atleta, priorizando siempre la técnica segura y la progresión gradual.',
            perfilIdeal:
                'Personas de cualquier nivel que buscan acondicionamiento general, pérdida de grasa, ganancia de fuerza y pertenecer a una comunidad activa. Ideal para quien quiere entrenar con propósito y variedad.',
            beneficios: [
                'Mejora cardiovascular y fuerza general',
                'Movimientos funcionales aplicables a la vida diaria',
                'Comunidad y motivación constante'
            ]
        },
        'Halterofilia': {
            categoria: 'Fuerza y Alta Intensidad',
            intensidad: 'Alta',
            enfoque: 'Fuerza y Potencia',
            imagen: 'https://images.unsplash.com/photo-1526401485004-46910ecc8e51?auto=format&fit=crop&w=800&q=80',
            alt: 'Atleta de halterofilia realizando levantamiento olímpico con barra',
            descripcionLarga:
                'Halterofilia es el arte de levantar la barra con técnica. Trabajamos los dos movimientos olímpicos: arranque (snatch) y envión (clean & jerk), desglosados en progresiones, accesorios y movilidad específica para desarrollar potencia, precisión y fuerza explosiva.',
            perfilIdeal:
                'Atletas intermedios y avanzados que desean mejorar su técnica y potencia, así como principiantes dispuestos a aprender desde cero con paciencia y disciplina.',
            beneficios: [
                'Técnica depurada de levantamiento olímpico',
                'Potencia y fuerza explosiva',
                'Movilidad y estabilidad articular'
            ]
        },
        'CrossFit Kids': {
            categoria: 'Todas las Edades',
            intensidad: 'Adaptable',
            enfoque: 'Desarrollo Motriz',
            imagen: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=800&q=80',
            alt: 'Niños realizando actividad física y entrenamiento motriz',
            descripcionLarga:
                'CrossFit Kids es un espacio diseñado para que los niños desarrollen sus capacidades físicas a través del juego, la cooperación y el movimiento. Trabajamos coordinación, agilidad, equilibrio y hábitos saludables en un entorno seguro y divertido.',
            perfilIdeal:
                'Niños desde edad temprana que desean un espacio de actividad física divertida, así como padres que buscan fomentar disciplina y hábitos saludables desde la infancia.',
            beneficios: [
                'Coordinación motriz y agilidad',
                'Trabajo en equipo y disciplina',
                'Hábitos saludables desde la infancia'
            ]
        },
        'CrossFit 60y+': {
            categoria: 'Todas las Edades',
            intensidad: 'Adaptable',
            enfoque: 'Longevidad Activa',
            imagen: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80',
            alt: 'Adulto mayor entrenando movilidad y fuerza funcional',
            descripcionLarga:
                'Un programa pensado para adultos mayores que quieren mantenerse activos, independientes y fuertes. Adaptamos cada movimiento a las capacidades de cada persona, enfocándonos en fuerza útil, equilibrio, movilidad articular y prevención de caídas.',
            perfilIdeal:
                'Personas de 60 años en adelante que desean mantener o mejorar su autonomía, fuerza funcional y calidad de vida a través del movimiento.',
            beneficios: [
                'Fuerza funcional para el día a día',
                'Equilibrio y prevención de caídas',
                'Movilidad articular y autonomía'
            ]
        },
        'Entrenamiento Funcional': {
            categoria: 'Fuerza y Alta Intensidad',
            intensidad: 'Media / Alta',
            enfoque: 'Rendimiento Diario',
            imagen: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
            alt: 'Persona entrenando functional con kettlebells y movimientos funcionales',
            descripcionLarga:
                'Entrenamiento Funcional se enfoca en patrones de movimiento multiarticulares que fortalecen el core y mejoran tus capacidades físicas para la vida cotidiana y el deporte. Es un excelente puente entre el acondicionamiento general y el CrossFit.',
            perfilIdeal:
                'Personas que buscan mejorar su condición física general, fortalecer su core y moverse mejor en la vida diaria, sin la intensidad del CrossFit competitivo.',
            beneficios: [
                'Core fuerte y estabilidad general',
                'Transferencia directa a la vida diaria',
                'Mejora de fuerza, movilidad y resistencia'
            ]
        },
        'Readaptación Deportiva': {
            categoria: 'Salud, Embarazo y Readaptación',
            intensidad: 'Baja / Media',
            enfoque: 'Retorno Seguro',
            imagen: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80',
            alt: 'Terapeuta físico apoyando readaptación deportiva y movilidad',
            descripcionLarga:
                'Un proceso progresivo y supervisado para recuperar fuerza, estabilidad y confianza tras una lesión. Trabajamos en conjunto contigo (y con tu médico o fisioterapeuta si lo hay) para que vuelvas al deporte de forma segura y sostenible.',
            perfilIdeal:
                'Atletas o personas activas que han sufrido una lesión y buscan un retorno progresivo y seguro a la actividad física.',
            beneficios: [
                'Recuperación progresiva y segura',
                'Fortalecimiento y estabilidad articular',
                'Retorno gradual al rendimiento deportivo'
            ]
        },
        'Entrenamiento para Mujeres Embarazadas': {
            categoria: 'Salud, Embarazo y Readaptación',
            intensidad: 'Adaptable',
            enfoque: 'Etapa Prenatal / Postnatal',
            imagen: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?auto=format&fit=crop&w=800&q=80',
            alt: 'Mujer embarazada realizando ejercicios seguros de movilidad y acondicionamiento',
            descripcionLarga:
                'Programa de acondicionamiento físico seguro, control postural, fortalecimiento de piso pélvico y movilidad adaptada a cada trimestre. Cada sesión se ajusta a tu etapa y a las indicaciones de tu médico, con el objetivo de que llegues al parto y al postparto en las mejores condiciones.',
            perfilIdeal:
                'Mujeres embarazadas (previa autorización médica) y mujeres en etapa postnatal que desean retomar la actividad física de forma segura.',
            beneficios: [
                'Fortalecimiento del piso pélvico',
                'Control postural y movilidad segura',
                'Preparación física para el parto y postparto'
            ]
        },
        'Programación de Pre-competencia': {
            categoria: 'Fuerza y Alta Intensidad',
            intensidad: 'Alta',
            enfoque: 'Planificación Específica',
            imagen: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=800&q=80',
            alt: 'Atleta entrenando con programación de precompetencia y alta intensidad',
            descripcionLarga:
                'Programación avanzada con periodización de cargas, técnica y estrategia energética diseñada para atletas que se preparan para competir. Incluye planificación de mesociclos, control de volumen e intensidad, y seguimiento individualizado.',
            perfilIdeal:
                'Atletas de CrossFit o halterofilia con experiencia previa que buscan competir y necesitan una preparación estructurada y específica.',
            beneficios: [
                'Periodización de cargas y descargas',
                'Estrategia energética y táctica de competencia',
                'Seguimiento individualizado del progreso'
            ]
        },
        'Ejercicios Terapéuticos': {
            categoria: 'Salud, Embarazo y Readaptación',
            intensidad: 'Baja',
            enfoque: 'Movilidad y Postura',
            imagen: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
            alt: 'Persona realizando ejercicios terapéuticos de movilidad y estiramiento',
            descripcionLarga:
                'Rutinas correctivas enfocadas en aliviar molestias musculares, mejorar rangos de movimiento y prevenir lesiones. Trabajamos movilidad articular, corrección postural y ejercicios específicos según las necesidades de cada persona.',
            perfilIdeal:
                'Personas con molestias musculares, rigidez, malas posturas o que desean prevenir lesiones y mejorar su calidad de movimiento.',
            beneficios: [
                'Alivio de molestias musculares',
                'Mejora de rangos de movimiento',
                'Prevención de lesiones y corrección postural'
            ]
        },
        'HYROX': {
            categoria: 'Fuerza y Alta Intensidad',
            intensidad: 'Alta',
            enfoque: 'Resistencia y Functional',
            imagen: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=800&q=80',
            alt: 'Atleta entrenando resistencia y fuerza funcional para HYROX',
            descripcionLarga:
                'HYROX es un formato de carrera funcional indoor que consiste en completar 8 estaciones de trabajo (ski erg, sled push, sled pull, burpee broad jumps, rowing, farmers carry, sandbag lunges y wall balls) intercaladas con 8 bloques de 1 km de carrera. En Gracida Workout preparamos cada estación con técnica, fuerza específica y estrategia de ritmo para que llegues a la línea de meta en tu mejor versión.',
            perfilIdeal:
                'Atletas y personas activas con base de resistencia y fuerza que buscan un objetivo competitivo o un reto personal de alto rendimiento. También ideal para quienes quieren mejorar su capacidad de trabajo y resistencia general.',
            beneficios: [
                'Resistencia cardiovascular y muscular',
                'Fuerza aplicada y capacidad de trabajo',
                'Estrategia de ritmo y transiciones'
            ]
        }

    };

    // ========================================================
    // 1. MENÚ HAMBURGUESA MÓVIL
    // ========================================================
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-link');
    const iconMenu = menuToggle ? menuToggle.querySelector('i') : null;

    const abrirMenu = () => {
        if (!mainNav || !menuToggle || !iconMenu) return;
        mainNav.classList.add('is-open');
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.setAttribute('aria-label', 'Cerrar menú de navegación');
        iconMenu.classList.remove('fa-bars');
        iconMenu.classList.add('fa-times');
        document.body.classList.add('menu-open');
    };

    const cerrarMenu = () => {
        if (!mainNav || !menuToggle || !iconMenu) return;
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menú de navegación');
        iconMenu.classList.remove('fa-times');
        iconMenu.classList.add('fa-bars');
        document.body.classList.remove('menu-open');
    };

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const estaAbierto = mainNav.classList.contains('is-open');
            estaAbierto ? cerrarMenu() : abrirMenu();
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            if (mainNav && mainNav.classList.contains('is-open')) {
                cerrarMenu();
            }
        });
    });

    document.addEventListener('click', (event) => {
        if (!mainNav || !menuToggle) return;
        const clickDentroNav = mainNav.contains(event.target);
        const clickEnToggle = menuToggle.contains(event.target);

        if (mainNav.classList.contains('is-open') && !clickDentroNav && !clickEnToggle) {
            cerrarMenu();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && mainNav && mainNav.classList.contains('is-open')) {
            cerrarMenu();
            if (menuToggle) menuToggle.focus();
        }
    });

    // ========================================================
    // 2. HEADER CON SOMBRA AL HACER SCROLL
    // ========================================================
    const siteHeader = document.getElementById('siteHeader');

    const actualizarHeader = () => {
        if (!siteHeader) return;
        if (window.scrollY > 10) {
            siteHeader.classList.add('is-scrolled');
        } else {
            siteHeader.classList.remove('is-scrolled');
        }
    };

    actualizarHeader();
    window.addEventListener('scroll', actualizarHeader, { passive: true });

    // ========================================================
    // 3. ENLACE ACTIVO EN EL NAVBAR SEGÚN SCROLL
    // ========================================================
    const seccionesConNav = Array.from(document.querySelectorAll('section[id]'));

    const marcarEnlaceActivo = () => {
        const scrollActual = window.scrollY + 120;
        let seccionActual = '';

        seccionesConNav.forEach((seccion) => {
            const top = seccion.offsetTop;
            const alto = seccion.offsetHeight;

            if (scrollActual >= top && scrollActual < top + alto) {
                seccionActual = seccion.id;
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            link.removeAttribute('aria-current');

            const href = link.getAttribute('href');
            if (!href || !href.startsWith('#')) return;

            const id = href.substring(1);
            if (id === seccionActual) {
                link.classList.add('active');
                link.setAttribute('aria-current', 'page');
            }
        });
    };

    marcarEnlaceActivo();
    window.addEventListener('scroll', marcarEnlaceActivo, { passive: true });

    // ========================================================
    // 4. SCROLL SUAVE PARA ENLACES INTERNOS
    // ========================================================
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (event) => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            event.preventDefault();

            if (mainNav && mainNav.classList.contains('is-open')) {
                cerrarMenu();
            }

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // ========================================================
    // 5. FILTRO + BUSCADOR DE PROGRAMAS
    // ========================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const programCards = document.querySelectorAll('.programa-card');
    const programSearch = document.getElementById('programSearch');
    const noResults = document.getElementById('noResults');

    const aplicarFiltros = () => {
        const activeFilterBtn = document.querySelector('.filter-btn.is-active');
        const filtro = activeFilterBtn ? (activeFilterBtn.dataset.filter || 'todos') : 'todos';
        const termino = programSearch ? programSearch.value.toLowerCase().trim() : '';

        let visibles = 0;

        programCards.forEach((card) => {
            const categoria = card.dataset.category || '';
            const titleEl = card.querySelector('h3');
            const descEl = card.querySelector('.programa-desc');
            const benefitsEl = card.querySelector('.programa-benefits');

            const texto =
                (titleEl ? titleEl.textContent.toLowerCase() : '') + ' ' +
                (descEl ? descEl.textContent.toLowerCase() : '') + ' ' +
                (benefitsEl ? benefitsEl.textContent.toLowerCase() : '');

            const cumpleCategoria = filtro === 'todos' || categoria === filtro;
            const cumpleBusqueda = !termino || texto.includes(termino);

            const mostrar = cumpleCategoria && cumpleBusqueda;
            card.classList.toggle('is-hidden', !mostrar);

            if (mostrar) visibles++;
        });

        if (noResults) {
            noResults.hidden = visibles > 0;
        }
    };

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            aplicarFiltros();
        });
    });

    if (programSearch) {
        let searchTimer = null;
        programSearch.addEventListener('input', () => {
            if (searchTimer) clearTimeout(searchTimer);
            searchTimer = setTimeout(aplicarFiltros, 120);
        });
    }

    // ========================================================
    // 6. QUICK-JUMP PILLS (Hero -> filtro correspondiente)
    // ========================================================
    const quickPills = document.querySelectorAll('.quick-pill');

    quickPills.forEach((pill) => {
        pill.addEventListener('click', () => {
            const filtro = pill.dataset.filter;
            if (!filtro) return;

            // Activar el botón de filtro correspondiente
            filterButtons.forEach((b) => {
                b.classList.toggle('is-active', b.dataset.filter === filtro);
            });

            // Limpiar búsqueda
            if (programSearch) programSearch.value = '';

            aplicarFiltros();

            // Scroll suave a la sección de programas
            const seccionProgramas = document.getElementById('programas');
            if (seccionProgramas) {
                setTimeout(() => {
                    seccionProgramas.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }, 60);
            }
        });
    });

    // ========================================================
    // 7. PRESELECCIÓN DE DISCIPLINA Y SCROLL AL FORMULARIO
    // ========================================================
    const programaSelect = document.getElementById('programaSelect');
    const seccionContacto = document.getElementById('contacto');

    const preseleccionarPrograma = (programa) => {
        if (programaSelect && programa) {
            programaSelect.value = programa;
        }

        if (seccionContacto) {
            seccionContacto.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

        if (programaSelect) {
            setTimeout(() => {
                programaSelect.focus({ preventScroll: true });
            }, 650);
        }
    };

    // Botones "Inscríbete" dentro de las tarjetas
    document.querySelectorAll('.btn-inscribir').forEach((boton) => {
        boton.addEventListener('click', () => {
            preseleccionarPrograma(boton.dataset.program || '');
        });
    });

    // ========================================================
    // 8. MODAL DE DETALLES DE PROGRAMA
    // ========================================================
    const modal = document.getElementById('programModal');
    const modalClose = document.getElementById('modalClose');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalImage = document.getElementById('modalImage');
    const modalBadge = document.getElementById('modalBadge');
    const modalTitle = document.getElementById('modalTitle');
    const modalMeta = document.getElementById('modalMeta');
    const modalDesc = document.getElementById('modalDesc');
    const modalPerfil = document.getElementById('modalPerfil');
    const modalBenefits = document.getElementById('modalBenefits');
    const modalInscribir = document.getElementById('modalInscribir');

    let lastFocusedElement = null;
    let currentProgram = '';

    const abrirModal = (programaKey) => {
        if (!modal) return;

        const data = PROGRAMAS_DATA[programaKey];
        if (!data) return;

        currentProgram = programaKey;

        // Rellenar contenido
        if (modalImage) {
            modalImage.src = data.imagen;
            modalImage.alt = data.alt || programaKey;
        }

        if (modalBadge) modalBadge.textContent = data.categoria;
        if (modalTitle) modalTitle.textContent = programaKey;

        if (modalMeta) {
            modalMeta.innerHTML = `
                <span><i class="fas fa-fire" aria-hidden="true"></i> Intensidad: ${data.intensidad}</span>
                <span><i class="fas fa-bullseye" aria-hidden="true"></i> Enfoque: ${data.enfoque}</span>
            `;
        }

        if (modalDesc) modalDesc.textContent = data.descripcionLarga;
        if (modalPerfil) modalPerfil.textContent = data.perfilIdeal;

        if (modalBenefits) {
            modalBenefits.innerHTML = data.beneficios
                .map((b) => `<li>${b}</li>`)
                .join('');
        }

        // Guardar foco actual y abrir
        lastFocusedElement = document.activeElement;
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');

        // Foco al botón de cerrar
        setTimeout(() => {
            if (modalClose) modalClose.focus();
        }, 120);
    };

    const cerrarModal = () => {
        if (!modal) return;

        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');

        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            setTimeout(() => lastFocusedElement.focus(), 120);
        }
    };

    // Botones "Ver detalles" en tarjetas
    document.querySelectorAll('.btn-detalles').forEach((boton) => {
        boton.addEventListener('click', () => {
            abrirModal(boton.dataset.program || '');
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', cerrarModal);
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', cerrarModal);
    }

    // Cerrar al hacer clic en el overlay (fuera del modal)
    if (modal) {
        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                cerrarModal();
            }
        });
    }

    // Cerrar con Escape
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal && modal.classList.contains('is-open')) {
            cerrarModal();
        }
    });

    // Focus trap básico dentro del modal
    if (modal) {
        modal.addEventListener('keydown', (event) => {
            if (event.key !== 'Tab') return;
            if (!modal.classList.contains('is-open')) return;

            const focusables = modal.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            if (focusables.length === 0) return;

            const first = focusables[0];
            const last = focusables[focusables.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        });
    }

    // Botón "Inscríbete" dentro del modal
    if (modalInscribir) {
        modalInscribir.addEventListener('click', () => {
            const programa = currentProgram;
            cerrarModal();

            // Esperar a que se cierre el modal antes de hacer scroll
            setTimeout(() => {
                preseleccionarPrograma(programa);
            }, 200);
        });
    }

    // ========================================================
    // 9. BOTÓN "CLASE MUESTRA" DE LA NAVBAR
    // ========================================================
    const quickClaseMuestra = document.querySelector('[data-quick="clase-muestra"]');
    const mensajeField = document.getElementById('mensaje');

    if (quickClaseMuestra) {
        quickClaseMuestra.addEventListener('click', () => {
            if (mensajeField && !mensajeField.value.trim()) {
                mensajeField.value = 'Quiero agendar una clase muestra.';
            }
        });
    }

    // ========================================================
    // 10. FORMULARIO DE CONTACTO / INSCRIPCIÓN
    // ========================================================
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const formSpinner = document.getElementById('formSpinner');
    const formBanner = document.getElementById('formBanner');
    const btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;

    let bannerTimeout = null;

    const mostrarBanner = (tipo, mensaje) => {
        if (!formBanner) return;

        formBanner.textContent = mensaje;
        formBanner.classList.remove('success', 'error');
        formBanner.classList.add(tipo);
        formBanner.hidden = false;

        if (bannerTimeout) {
            clearTimeout(bannerTimeout);
        }

        bannerTimeout = setTimeout(() => {
            formBanner.hidden = true;
        }, 7000);
    };

    const cambiarEstadoBoton = (enviando) => {
        if (!submitBtn || !btnText || !formSpinner) return;

        submitBtn.disabled = enviando;
        btnText.textContent = enviando ? 'Enviando...' : 'Enviar inscripción';
        formSpinner.hidden = !enviando;
    };

    if (contactForm) {
        contactForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            cambiarEstadoBoton(true);

            try {
                const formData = new FormData(contactForm);

                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (!response.ok) {
                    throw new Error('Error en el envío');
                }

                contactForm.reset();

                if (programaSelect) {
                    programaSelect.selectedIndex = 0;
                }

                mostrarBanner(
                    'success',
                    '¡Gracias! Tu inscripción fue recibida correctamente. Nos pondremos en contacto contigo pronto.'
                );

            } catch (error) {
                mostrarBanner(
                    'error',
                    'Hubo un problema al enviar tu inscripción. Inténtalo de nuevo o contáctanos por WhatsApp.'
                );
            } finally {
                cambiarEstadoBoton(false);
            }
        });
    }

    // ========================================================
    // 11. FALLBACK EXTRA PARA LOGOS
    // ========================================================
    document.querySelectorAll('.logo-img').forEach((img) => {
        img.addEventListener('error', () => {
            img.style.display = 'none';
            const fallback = img.nextElementSibling;
            if (fallback && fallback.classList.contains('brand-fallback')) {
                fallback.classList.add('is-visible');
            }
        });
    });

});