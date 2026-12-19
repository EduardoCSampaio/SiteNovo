import { Briefcase, ShieldCheck, Snowflake, Sparkles, Users } from 'lucide-react';

export const FLEET_DATA = [
  {
    id: 'spin',
    capacity: 6,
    basePrice: 250,
    i18n: {
      PT: {
        badge: 'ATÉ 6 PASSAGEIROS',
        name: 'Chevrolet Spin Executiva',
        subtitle:
          'Ideal para casais, famílias e grupos de até 6 passageiros com agilidade nas fronteiras',
        luggage: 'Amplo porta-malas para bagagens e compras',
        specs: [
          'Até 6 passageiros (valor fechado)',
          'Ar-condicionado integral',
          'Credenciada COOP-IGU & Cadastur',
          'Guarda segura de compras no Paraguai'
        ]
      },
      ES: {
        badge: 'HASTA 6 PASAJEROS',
        name: 'Chevrolet Spin Ejecutiva',
        subtitle:
          'Ideal para parejas, familias y grupos de hasta 6 pasajeros con agilidad en las fronteras',
        luggage: 'Amplio maletero para equipaje y compras',
        specs: [
          'Hasta 6 pasajeros (tarifa cerrada)',
          'Aire acondicionado integral',
          'Acreditada COOP-IGU y Cadastur',
          'Guarda segura de compras en Paraguay'
        ]
      },
      EN: {
        badge: 'UP TO 6 PASSENGERS',
        name: 'Executive Chevrolet Spin',
        subtitle:
          'Ideal for couples, families, and groups up to 6 passengers with fast border crossings',
        luggage: 'Spacious trunk for luggage and shopping bags',
        specs: [
          'Up to 6 passengers (flat rate)',
          'Full-cabin air conditioning',
          'Licensed COOP-IGU & Cadastur',
          'Safe storage for Paraguay shopping'
        ]
      }
    },
    specIcons: [Users, Snowflake, ShieldCheck, Briefcase],
    photos: [
      {
        src: '/fotos/1bd9a186-c754-413b-984d-e7d5dc6cb2eb.jpg',
        i18n: {
          PT: {
            alt: 'Chevrolet Spin Azul Marinho - Vista 3/4 traseira e lateral',
            angleLabel: 'Vista 3/4 Lateral',
            hotspots: [
              {
                id: 1,
                x: 20,
                y: 41,
                title: 'Credenciamento Oficial COOP-IGU',
                desc: 'Veículo regularizado para turismo receptivo e travessia oficial Brasil, Argentina e Paraguai.'
              },
              {
                id: 2,
                x: 68,
                y: 44,
                title: 'Registro Legalizado Cadastur',
                desc: 'Empresa autorizada com registro turístico em Foz do Iguaçu para fiscalização rápida nas aduanas.'
              },
              {
                id: 3,
                x: 88,
                y: 52,
                title: 'Porta-Malas Espaçoso',
                desc: 'Capacidade ideal para bagagens de aeroporto ou sacolas das compras no Paraguai e Duty Free.'
              }
            ]
          },
          ES: {
            alt: 'Chevrolet Spin Azul Marino - Vista 3/4 trasera y lateral',
            angleLabel: 'Vista 3/4 Lateral',
            hotspots: [
              {
                id: 1,
                x: 20,
                y: 41,
                title: 'Acreditación Oficial COOP-IGU',
                desc: 'Vehículo habilitado para turismo receptivo y cruce oficial entre Brasil, Argentina y Paraguay.'
              },
              {
                id: 2,
                x: 68,
                y: 44,
                title: 'Registro Legalizado Cadastur',
                desc: 'Empresa autorizada con registro turístico en Foz do Iguaçu para control ágil en aduanas.'
              },
              {
                id: 3,
                x: 88,
                y: 52,
                title: 'Maletero Espacioso',
                desc: 'Capacidad ideal para equipaje de aeropuerto o bolsas de compras en Paraguay y Duty Free.'
              }
            ]
          },
          EN: {
            alt: 'Navy Blue Chevrolet Spin - Rear and side 3/4 view',
            angleLabel: '3/4 Side View',
            hotspots: [
              {
                id: 1,
                x: 20,
                y: 41,
                title: 'Official COOP-IGU Accreditation',
                desc: 'Licensed vehicle authorized for inbound tourism and official crossings across Brazil, Argentina, and Paraguay.'
              },
              {
                id: 2,
                x: 68,
                y: 44,
                title: 'Cadastur Registered Operator',
                desc: 'Officially registered tourism company in Foz do Iguaçu for smooth customs clearance.'
              },
              {
                id: 3,
                x: 88,
                y: 52,
                title: 'Spacious Cargo Trunk',
                desc: 'Generous space for airport luggage or shopping bags from Paraguay and Duty Free.'
              }
            ]
          }
        }
      },
      {
        src: '/fotos/b916343e-dcb7-4c51-992b-60d31596214e.jpg',
        i18n: {
          PT: {
            alt: 'Chevrolet Spin Azul Marinho - Perfil lateral direito',
            angleLabel: 'Perfil Completo',
            hotspots: [
              {
                id: 1,
                x: 63,
                y: 41,
                title: 'Identificação Receptivo & Eventos',
                desc: 'Atendimento pontual na porta do seu hotel, pousada ou aeroporto.'
              },
              {
                id: 2,
                x: 45,
                y: 33,
                title: 'Cabine Confortável & Silenciosa',
                desc: 'Vidros com proteção solar e climatização ajustada para os dias quentes de Foz.'
              }
            ]
          },
          ES: {
            alt: 'Chevrolet Spin Azul Marino - Perfil lateral derecho',
            angleLabel: 'Perfil Completo',
            hotspots: [
              {
                id: 1,
                x: 63,
                y: 41,
                title: 'Identificación Receptivo y Eventos',
                desc: 'Atención puntual en la puerta de tu hotel, posada o aeropuerto.'
              },
              {
                id: 2,
                x: 45,
                y: 33,
                title: 'Cabina Cómoda y Silenciosa',
                desc: 'Vidrios con protección solar y climatización ajustada para los días cálidos de Foz.'
              }
            ]
          },
          EN: {
            alt: 'Navy Blue Chevrolet Spin - Right side profile',
            angleLabel: 'Full Side Profile',
            hotspots: [
              {
                id: 1,
                x: 63,
                y: 41,
                title: 'Inbound Tourism & Events Badge',
                desc: 'Punctual pickup right at the door of your hotel, guesthouse, or airport.'
              },
              {
                id: 2,
                x: 45,
                y: 33,
                title: 'Quiet & Comfortable Cabin',
                desc: 'UV-tinted windows and climate control tuned for warm Foz do Iguaçu days.'
              }
            ]
          }
        }
      }
    ]
  },
  {
    id: 'van',
    capacity: 10,
    basePrice: 300,
    i18n: {
      PT: {
        badge: 'ATÉ 10 PASSAGEIROS',
        name: 'Van Executiva Climatizada',
        subtitle:
          'Perfeita para famílias grandes e grupos de até 10 passageiros viajando juntos',
        luggage: 'Bagageiro amplo para o grupo',
        specs: [
          'Até 10 passageiros com conforto',
          'Ar-condicionado de teto central',
          'Porta lateral automática',
          'Frota credenciada COOP-IGU'
        ]
      },
      ES: {
        badge: 'HASTA 10 PASAJEROS',
        name: 'Van Ejecutiva Climatizada',
        subtitle:
          'Perfecta para familias grandes y grupos de hasta 10 pasajeros viajando juntos',
        luggage: 'Amplio espacio de equipaje para el grupo',
        specs: [
          'Hasta 10 pasajeros con comodidad',
          'Aire acondicionado central de techo',
          'Puerta lateral automática',
          'Flota acreditada COOP-IGU'
        ]
      },
      EN: {
        badge: 'UP TO 10 PASSENGERS',
        name: 'Executive Air-Conditioned Van',
        subtitle:
          'Perfect for large families and groups up to 10 passengers traveling together',
        luggage: 'Large luggage compartment for the whole group',
        specs: [
          'Up to 10 passengers in comfort',
          'Central roof air conditioning',
          'Automatic sliding side door',
          'COOP-IGU licensed fleet'
        ]
      }
    },
    specIcons: [Users, Snowflake, Sparkles, ShieldCheck],
    photos: [
      {
        src: '/fotos/cdb5a88f-2cdf-402d-8be2-8c9e18135dc6.jpg',
        i18n: {
          PT: {
            alt: 'Van Executiva Branca e Laranja - Lado direito com porta automática',
            angleLabel: 'Lado Embarque',
            hotspots: [
              {
                id: 1,
                x: 24,
                y: 16,
                title: 'Ar-Condicionado Central de Teto',
                desc: 'Refrigeração potente distribuída por toda a cabine, do primeiro ao último banco.'
              },
              {
                id: 2,
                x: 34,
                y: 41,
                title: 'Porta Automática',
                desc: 'Embarque e desembarque prático e seguro para crianças, idosos e grupos.'
              },
              {
                id: 3,
                x: 59,
                y: 45,
                title: 'Turismo Receptivo Credenciado',
                desc: 'Veículo vistoriado com seguro de passageiros para toda a Tríplice Fronteira.'
              }
            ]
          },
          ES: {
            alt: 'Van Ejecutiva Blanca y Naranja - Lado derecho con puerta automática',
            angleLabel: 'Lado Embarque',
            hotspots: [
              {
                id: 1,
                x: 24,
                y: 16,
                title: 'Aire Acondicionado Central de Techo',
                desc: 'Refrigeración potente distribuida por toda la cabina, desde el primero hasta el último asiento.'
              },
              {
                id: 2,
                x: 34,
                y: 41,
                title: 'Puerta Automática',
                desc: 'Subida y bajada práctica y segura para niños, adultos mayores y grupos.'
              },
              {
                id: 3,
                x: 59,
                y: 45,
                title: 'Turismo Receptivo Acreditado',
                desc: 'Vehículo inspeccionado con seguro de pasajeros para toda la Triple Frontera.'
              }
            ]
          },
          EN: {
            alt: 'White and Orange Executive Van - Right side with automatic door',
            angleLabel: 'Boarding Side',
            hotspots: [
              {
                id: 1,
                x: 24,
                y: 16,
                title: 'Central Roof Air Conditioning',
                desc: 'High-output cooling distributed evenly from the front row to the rear seats.'
              },
              {
                id: 2,
                x: 34,
                y: 41,
                title: 'Automatic Sliding Door',
                desc: 'Easy, safe boarding and exit for children, seniors, and tour groups.'
              },
              {
                id: 3,
                x: 59,
                y: 45,
                title: 'Licensed Inbound Tourism',
                desc: 'Inspected vehicle with full passenger insurance across the Triple Frontier.'
              }
            ]
          }
        }
      },
      {
        src: '/fotos/68e30948-8cf2-4e6d-86fe-c19bc855f6af.jpg',
        i18n: {
          PT: {
            alt: 'Van Executiva Branca e Laranja - Perfil esquerdo completo',
            angleLabel: 'Perfil Esquerdo',
            hotspots: [
              {
                id: 1,
                x: 31,
                y: 56,
                title: 'Frota Credenciada COOP-IGU',
                desc: 'Identificação visual de fácil reconhecimento nos pontos de encontro e parques.'
              },
              {
                id: 2,
                x: 56,
                y: 42,
                title: 'Salão Amplo para Grupos',
                desc: 'Poltronas reclináveis e espaço interno para viajar com todo o grupo junto.'
              }
            ]
          },
          ES: {
            alt: 'Van Ejecutiva Blanca y Naranja - Perfil izquierdo completo',
            angleLabel: 'Perfil Izquierdo',
            hotspots: [
              {
                id: 1,
                x: 31,
                y: 56,
                title: 'Flota Acreditada COOP-IGU',
                desc: 'Identificación visual fácil de reconocer en puntos de encuentro y parques.'
              },
              {
                id: 2,
                x: 56,
                y: 42,
                title: 'Salón Amplio para Grupos',
                desc: 'Asientos reclinables y gran espacio interior para viajar todo el grupo junto.'
              }
            ]
          },
          EN: {
            alt: 'White and Orange Executive Van - Full left profile',
            angleLabel: 'Left Side Profile',
            hotspots: [
              {
                id: 1,
                x: 31,
                y: 56,
                title: 'COOP-IGU Licensed Fleet',
                desc: 'Easy-to-spot branding at meeting points, hotels, and national parks.'
              },
              {
                id: 2,
                x: 56,
                y: 42,
                title: 'Spacious Group Cabin',
                desc: 'Reclining seats and generous legroom so your entire group travels together.'
              }
            ]
          }
        }
      }
    ]
  }
];