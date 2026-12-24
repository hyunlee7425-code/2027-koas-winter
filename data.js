/**
 * KOAS Winter Meeting 2027 — Site Content Data
 * ============================================================================
 * Edit this file to update talk titles, abstracts (with LaTeX / MathJax v3),
 * session speaker assignments, venue notes, and organizer contact information.
 *
 * MathJax v3 is enabled across titles, abstracts, overview, and schedule items:
 *   - Inline math:  $...$  or  \(...\)
 *   - Display math: $$...$$ or \[...\]
 *
 * NOTE on JavaScript strings:
 *   Inside regular quotes ("..." or '...'), escape backslashes twice (\\).
 *   Example: "$\\mathrm{dim}_{\\mathrm{nuc}}(A)$"
 *   Or use String.raw`...` so single backslashes work directly like LaTeX:
 *   Example: String.raw`Let $A$ be a simple separable $C^*$-algebra with $\mathrm{dim}_{\mathrm{nuc}}(A) < \infty$.`
 *
 * ----------------------------------------------------------------------------
 * EXAMPLE SPEAKER ENTRY WITH LATEX MATH (for future reference — commented out):
 * ----------------------------------------------------------------------------
 * {
 *   id: "example-speaker",
 *   name: {
 *     en: "Jane Doe",
 *     kr: "Jane Doe"
 *   },
 *   affiliation: {
 *     en: "Department of Mathematical Sciences, Example University",
 *     kr: "예시대학교 수리과학부"
 *   },
 *   role: {
 *     en: "Invited Speaker",
 *     kr: "초청 연사"
 *   },
 *   isInvited: true,
 *   duration: {
 *     en: "90 min (2 sessions)",
 *     kr: "90분 (2개 세션)"
 *   },
 *   title: {
 *     en: String.raw`Nuclear dimension and classification of $C^*$-algebras`,
 *     kr: String.raw`$C^*$-대수의 핵 차원과 분류 이론`
 *   },
 *   abstract: {
 *     en: String.raw`Let $A$ be a separable, simple, unital, nuclear $C^*$-algebra satisfying the UCT. We survey recent progress relating the nuclear dimension $\mathrm{dim}_{\mathrm{nuc}}(A)$ to $\mathcal{Z}$-stability and trace spaces:
 *
 * $$0 \longrightarrow I \longrightarrow A \longrightarrow B \longrightarrow 0$$
 *
 * In particular, we discuss how tracial approximation techniques yield sharp upper bounds for $\mathrm{dim}_{\mathrm{nuc}}(A)$ in crossed products $C(X) \rtimes_\alpha \Gamma$.`,
 *     kr: String.raw`가분이고 단순하며 단위원을 갖는 핵 $C^*$-대수 $A$를 생각하자. 본 발표에서는 핵 차원 $\mathrm{dim}_{\mathrm{nuc}}(A)$와 $\mathcal{Z}$-안정성 사이의 최근 연구 결과를 개관한다.
 *
 * $$0 \longrightarrow I \longrightarrow A \longrightarrow B \longrightarrow 0$$
 *
 * 특히 교차곱 $C(X) \rtimes_\alpha \Gamma$에 대한 $\mathrm{dim}_{\mathrm{nuc}}(A)$의 상계 추정을 논의한다.`
 *   }
 * }
 * ============================================================================
 */

window.KOAS_DATA = {
  meta: {
    siteTitle: {
      en: "KOAS Winter Meeting 2027 | Korea Operator Algebras Seminar",
      kr: "KOAS Winter Meeting 2027 | 한국 작용소 대수 겨울 세미나"
    },
    shortBrand: "KOAS 2027",
    eyebrow: {
      en: "January 12–13, 2027 · Goyang, South Korea",
      kr: "2027년 1월 12일–13일 · 경기도 고양"
    },
    title: {
      en: "KOAS Winter Meeting 2027",
      kr: "KOAS Winter Meeting 2027"
    },
    subtitle: {
      en: "Korea Operator Algebras Seminar – Winter Meeting",
      kr: "한국 작용소 대수 겨울 세미나"
    },
    dates: {
      en: "Tuesday, January 12, 2027 (13:00) – Wednesday, January 13, 2027 (18:30)",
      kr: "2027년 1월 12일(화) 13:00 – 1월 13일(수) 18:30"
    },
    datesShort: {
      en: "Jan 12–13, 2027",
      kr: "2027. 1. 12(화) – 1. 13(수)"
    },
    venueName: {
      en: "Sapphire Room, Sono Calm Goyang",
      kr: "소노캄 고양 사파이어 룸 (Sapphire Room, Sono Calm Goyang)"
    },
    venueAddress: {
      en: "20 Taegeuk-ro, Ilsandong-gu, Goyang-si, Gyeonggi-do, South Korea",
      kr: "경기도 고양시 일산동구 태극로 20"
    },
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Sono+Calm+Goyang+20+Taegeuk-ro+Ilsandong-gu+Goyang-si",
    naverMapsUrl:
      "https://map.naver.com/p/search/%EC%86%8C%EB%85%B8%EC%BA%84%20%EA%B3%A0%EC%96%91"
  },

  ui: {
    skipToContent: {
      en: "Skip to main content",
      kr: "본문 바로가기"
    },
    nav: {
      overview: { en: "Overview", kr: "소개" },
      speakers: { en: "Speakers", kr: "연사" },
      schedule: { en: "Schedule", kr: "일정" },
      venue: { en: "Venue & Info", kr: "장소 및 안내" },
      contact: { en: "Contact", kr: "문의" }
    },
    hero: {
      dateLabel: { en: "Dates", kr: "일시" },
      venueLabel: { en: "Venue", kr: "장소" },
      viewSchedule: { en: "View Schedule", kr: "일정 보기" },
      viewSpeakers: { en: "Confirmed Speakers", kr: "확정 연사 보기" }
    },
    sections: {
      overview: {
        eyebrow: { en: "About the Workshop", kr: "워크숍 소개" },
        heading: { en: "Overview", kr: "개요" }
      },
      speakers: {
        eyebrow: { en: "Program Participants", kr: "발표 연사" },
        heading: { en: "Confirmed Speakers", kr: "확정 연사" },
        note: {
          en: "Talk titles and abstracts will be updated here once confirmed. Click each card to view Title & Abstract.",
          kr: "발표 제목과 초록은 확정되는 대로 업데이트됩니다. 각 카드를 클릭해 발표 제목과 초록을 확인할 수 있습니다."
        },
        durationLabel: { en: "Format", kr: "발표 시간" },
        toggleShow: { en: "Title & Abstract", kr: "발표 제목 및 초록" },
        toggleHide: { en: "Hide Title & Abstract", kr: "제목 및 초록 닫기" },
        titleLabel: { en: "Title", kr: "발표 제목" },
        abstractLabel: { en: "Abstract", kr: "초록" }
      },
      schedule: {
        eyebrow: { en: "Timetable", kr: "세부 일정" },
        heading: { en: "Schedule", kr: "학술 일정" },
        note: {
          en: "All times are in Korea Standard Time (KST, UTC+9). Speaker assignments for each session will be announced soon.",
          kr: "모든 일정은 한국 표준시(KST) 기준입니다. 각 세션별 연사 배정은 추후 공지됩니다."
        },
        timeCol: { en: "Time", kr: "시간" },
        sessionCol: { en: "Session / Event", kr: "세션 / 행사" },
        speakerCol: { en: "Speaker", kr: "연사" }
      },
      venue: {
        eyebrow: { en: "Location & Practical Guide", kr: "개최 장소 및 현지 안내" },
        heading: { en: "Venue & Local Information", kr: "장소 및 현지 안내" },
        googleMaps: { en: "Open in Google Maps", kr: "구글 지도 열기" },
        naverMaps: { en: "Open in Naver Map", kr: "네이버 지도 열기" }
      },
      contact: {
        eyebrow: { en: "Organizing Committee", kr: "주최 및 문의" },
        heading: { en: "Contact & Organizers", kr: "주최자 및 문의처" }
      }
    },
    footer: {
      line1: {
        en: "KOAS Winter Meeting 2027 · Korea Operator Algebras Seminar",
        kr: "KOAS Winter Meeting 2027 · 한국 작용소 대수 겨울 세미나"
      },
      line2: {
        en: "Sapphire Room, Sono Calm Goyang · January 12–13, 2027",
        kr: "소노캄 고양 사파이어 룸 · 2027년 1월 12일–13일"
      }
    }
  },

  overview: {
    paragraphs: {
      en: [
        String.raw`The <strong>KOAS Winter Meeting 2027</strong> (Korea Operator Algebras Seminar – Winter Meeting) is a focused, small-scale winter workshop bringing together faculty members, postdoctoral fellows, and graduate students working in operator algebras ($C^*$-algebras, von Neumann algebras, and related fields).`,
        "Over two days at Sono Calm Goyang, participants will share intensive research lectures—ranging from foundational background to recent breakthroughs—paired with generous time for informal and open mathematical discussion."
      ],
      kr: [
        String.raw`<strong>KOAS Winter Meeting 2027</strong>(한국 작용소 대수 겨울 세미나)은 작용소 대수($C^*$-대수, 폰 노이만 대수 및 관련 분야)의 교수, 박사후연구원, 대학원생이 한자리에 모여 집중 발표와 자유로운 학술 토론을 나누는 소규모 동계 워크숍입니다.`,
        "소노캄 고양에서 이틀간 진행되는 이번 모임은 배경 이론부터 최신 연구 결과까지 깊이 있게 다루는 집중 강연과 함께, 연구자 간 밀도 있는 학술 교류를 위한 충분한 자유 토론 시간으로 구성됩니다."
      ]
    },
    highlights: [
      {
        label: { en: "Format", kr: "행사 성격" },
        value: {
          en: "Focused Winter Workshop",
          kr: "소규모 집중 동계 워크숍"
        }
      },
      {
        label: { en: "Sessions", kr: "발표 구성" },
        value: {
          en: "13 Lecture Sessions + Open Discussions",
          kr: "13개 발표 세션 + 자유 토론"
        }
      },
      {
        label: { en: "Location", kr: "개최 장소" },
        value: {
          en: "Sono Calm Goyang (Sapphire Room)",
          kr: "소노캄 고양 (사파이어 룸)"
        }
      }
    ]
  },

  speakers: [
    {
      id: "arimoto",
      name: {
        en: "Ryoya Arimoto",
        kr: "Ryoya Arimoto"
      },
      affiliation: {
        en: "Polytechnic University of Japan",
        kr: "Polytechnic University of Japan (일본)"
      },
      role: {
        en: "Invited Speaker",
        kr: "초청 연사"
      },
      isInvited: true,
      duration: {
        en: "90 min (2 sessions)",
        kr: "90분 (2개 세션)"
      },
      title: {
        en: "TBA",
        kr: "TBA (추후 공지)"
      },
      abstract: {
        en: "TBA",
        kr: "추후 공지 예정입니다."
      }
    },
    {
      // Notes: PhD 2023, Universidad de Santiago de Chile (Advisor: Andrés Navas); KIAS (Prof. Sang-hyun Kim's group)
      id: "dinamarca-opazo",
      name: {
        en: "Leonardo Dinamarca Opazo",
        kr: "Leonardo Dinamarca Opazo"
      },
      affiliation: {
        en: "Korea Institute for Advanced Study (KIAS)",
        kr: "고등과학원 (KIAS)"
      },
      role: {
        en: "Invited Speaker",
        kr: "초청 연사"
      },
      isInvited: true,
      duration: {
        en: "TBA",
        kr: "TBA"
      },
      title: {
        en: "TBA",
        kr: "TBA (추후 공지)"
      },
      abstract: {
        en: "TBA",
        kr: "추후 공지 예정입니다."
      }
    },
    {
      id: "xu",
      name: {
        en: "Zhendong Xu",
        kr: "Zhendong Xu"
      },
      affiliation: {
        en: "Research Institute of Mathematics, Seoul National University",
        kr: "서울대학교 수학연구소 (RIM, SNU)"
      },
      role: null,
      isInvited: false,
      duration: {
        en: "90 min (45 min background + 45 min main results)",
        kr: "90분 (배경 45분 + 주요 결과 45분)"
      },
      title: {
        en: "TBA",
        kr: "TBA (추후 공지)"
      },
      abstract: {
        en: "TBA",
        kr: "추후 공지 예정입니다."
      }
    },
    {
      id: "matsuda",
      name: {
        en: "Junichiro Matsuda",
        kr: "Junichiro Matsuda"
      },
      affiliation: {
        en: "Research Institute of Mathematics, Seoul National University",
        kr: "서울대학교 수학연구소 (RIM, SNU)"
      },
      role: null,
      isInvited: false,
      duration: {
        en: "TBA",
        kr: "TBA"
      },
      title: {
        en: "TBA",
        kr: "TBA (추후 공지)"
      },
      abstract: {
        en: "TBA",
        kr: "추후 공지 예정입니다."
      }
    },
    {
      id: "kh-kim",
      name: {
        en: "Kihoon Kim (김기훈)",
        kr: "김기훈 (Kihoon Kim)"
      },
      affiliation: {
        en: "Department of Mathematical Sciences, Seoul National University",
        kr: "서울대학교 수리과학부"
      },
      role: null,
      isInvited: false,
      duration: {
        en: "TBA",
        kr: "TBA"
      },
      title: {
        en: "TBA",
        kr: "TBA (추후 공지)"
      },
      abstract: {
        en: "TBA",
        kr: "추후 공지 예정입니다."
      }
    },
    {
      id: "dh-kim",
      name: {
        en: "Dong Hwan Kim (김동환)",
        kr: "김동환 (Dong Hwan Kim)"
      },
      affiliation: {
        en: "Department of Mathematical Sciences, Seoul National University",
        kr: "서울대학교 수리과학부"
      },
      role: null,
      isInvited: false,
      duration: {
        en: "TBA",
        kr: "TBA"
      },
      title: {
        en: "TBA",
        kr: "TBA (추후 공지)"
      },
      abstract: {
        en: "TBA",
        kr: "추후 공지 예정입니다."
      }
    },
    {
      id: "br-jang",
      name: {
        en: "Beom Rae Jang (장범래)",
        kr: "장범래 (Beom Rae Jang)"
      },
      affiliation: {
        en: "Department of Mathematical Sciences, Seoul National University",
        kr: "서울대학교 수리과학부"
      },
      role: null,
      isInvited: false,
      duration: {
        en: "TBA",
        kr: "TBA"
      },
      title: {
        en: "TBA",
        kr: "TBA (추후 공지)"
      },
      abstract: {
        en: "TBA",
        kr: "추후 공지 예정입니다."
      }
    }
  ],

  /**
   * Schedule items:
   * To assign a speaker to a session later, either:
   *   - set `speakerId: "arimoto"` (automatically links to the speaker's name & title in `speakers`), OR
   *   - set `speaker: { en: "...", kr: "..." }` and `talkTitle: { en: "...", kr: "..." }`.
   */
  schedule: [
    {
      id: "day1",
      tabLabel: { en: "Day 1", kr: "1일차 (Day 1)" },
      dateLabel: { en: "Tue, Jan 12, 2027", kr: "2027년 1월 12일 (화)" },
      items: [
        {
          time: "13:00–13:10",
          type: "ceremony",
          title: { en: "Introduction", kr: "개회 및 안내 (Introduction)" },
          speaker: null
        },
        {
          time: "13:10–13:50",
          type: "session",
          title: { en: "Session 1", kr: "Session 1" },
          speakerId: null,
          speaker: { en: "TBA", kr: "TBA" }
        },
        {
          time: "13:50–13:55",
          type: "break",
          title: { en: "Short break", kr: "짧은 휴식 (Short break)" },
          speaker: null
        },
        {
          time: "13:55–14:35",
          type: "session",
          title: { en: "Session 2", kr: "Session 2" },
          speakerId: null,
          speaker: { en: "TBA", kr: "TBA" }
        },
        {
          time: "14:35–14:55",
          type: "coffee",
          title: { en: "Coffee break", kr: "커피 브레이크 (Coffee break)" },
          speaker: null
        },
        {
          time: "14:55–15:35",
          type: "session",
          title: { en: "Session 3", kr: "Session 3" },
          speakerId: null,
          speaker: { en: "TBA", kr: "TBA" }
        },
        {
          time: "15:35–15:40",
          type: "break",
          title: { en: "Short break", kr: "짧은 휴식 (Short break)" },
          speaker: null
        },
        {
          time: "15:40–16:20",
          type: "session",
          title: { en: "Session 4", kr: "Session 4" },
          speakerId: null,
          speaker: { en: "TBA", kr: "TBA" }
        },
        {
          time: "16:20–18:00",
          type: "discussion",
          title: { en: "Free discussion", kr: "자유 토론 (Free discussion)" },
          speaker: null
        },
        {
          time: "18:00–",
          type: "meal",
          title: { en: "Dinner", kr: "만찬 (Dinner)" },
          speaker: null
        }
      ]
    },
    {
      id: "day2",
      tabLabel: { en: "Day 2", kr: "2일차 (Day 2)" },
      dateLabel: { en: "Wed, Jan 13, 2027", kr: "2027년 1월 13일 (수)" },
      items: [
        {
          time: "09:00–09:40",
          type: "session",
          title: { en: "Session 5", kr: "Session 5" },
          speakerId: null,
          speaker: { en: "TBA", kr: "TBA" }
        },
        {
          time: "09:40–09:45",
          type: "break",
          title: { en: "Short break", kr: "짧은 휴식 (Short break)" },
          speaker: null
        },
        {
          time: "09:45–10:25",
          type: "session",
          title: { en: "Session 6", kr: "Session 6" },
          speakerId: null,
          speaker: { en: "TBA", kr: "TBA" }
        },
        {
          time: "10:25–10:45",
          type: "coffee",
          title: { en: "Coffee break", kr: "커피 브레이크 (Coffee break)" },
          speaker: null
        },
        {
          time: "10:45–11:25",
          type: "session",
          title: { en: "Session 7", kr: "Session 7" },
          speakerId: null,
          speaker: { en: "TBA", kr: "TBA" }
        },
        {
          time: "11:25–11:30",
          type: "break",
          title: { en: "Short break", kr: "짧은 휴식 (Short break)" },
          speaker: null
        },
        {
          time: "11:30–12:10",
          type: "session",
          title: { en: "Session 8", kr: "Session 8" },
          speakerId: null,
          speaker: { en: "TBA", kr: "TBA" }
        },
        {
          time: "12:10–14:10",
          type: "meal",
          title: { en: "Lunch", kr: "점심 식사 (Lunch)" },
          speaker: null
        },
        {
          time: "14:10–14:50",
          type: "session",
          title: { en: "Session 9", kr: "Session 9" },
          speakerId: null,
          speaker: { en: "TBA", kr: "TBA" }
        },
        {
          time: "14:50–14:55",
          type: "break",
          title: { en: "Short break", kr: "짧은 휴식 (Short break)" },
          speaker: null
        },
        {
          time: "14:55–15:35",
          type: "session",
          title: { en: "Session 10", kr: "Session 10" },
          speakerId: null,
          speaker: { en: "TBA", kr: "TBA" }
        },
        {
          time: "15:35–15:55",
          type: "coffee",
          title: { en: "Coffee break", kr: "커피 브레이크 (Coffee break)" },
          speaker: null
        },
        {
          time: "15:55–16:35",
          type: "session",
          title: { en: "Session 11", kr: "Session 11" },
          speakerId: null,
          speaker: { en: "TBA", kr: "TBA" }
        },
        {
          time: "16:35–16:40",
          type: "break",
          title: { en: "Short break", kr: "짧은 휴식 (Short break)" },
          speaker: null
        },
        {
          time: "16:40–17:20",
          type: "session",
          title: { en: "Session 12", kr: "Session 12" },
          speakerId: null,
          speaker: { en: "TBA", kr: "TBA" }
        },
        {
          time: "17:20–17:30",
          type: "break",
          title: { en: "Break", kr: "휴식 (Break)" },
          speaker: null
        },
        {
          time: "17:30–18:10",
          type: "session",
          title: { en: "Session 13", kr: "Session 13" },
          speakerId: null,
          speaker: { en: "TBA", kr: "TBA" }
        },
        {
          time: "18:10–18:30",
          type: "discussion",
          title: {
            en: "Discussion and closing",
            kr: "토론 및 폐회 (Discussion and closing)"
          },
          speaker: null
        }
      ]
    }
  ],

  venueInfo: {
    equipmentNotice: {
      badge: { en: "Notice for Speakers", kr: "발표자 유의사항" },
      heading: {
        en: "Presentation Equipment (No Wall Chalkboard)",
        kr: "발표 장비 안내 (벽면 칠판 미설치)"
      },
      body: {
        en: "Please note that the Sapphire Room does not have a fixed wall-mounted chalkboard. Only a beam projector (HDMI connection) and a portable whiteboard are provided. Speakers planning extensive board work are strongly encouraged to prepare presentation slides or use a tablet for live handwriting.",
        kr: "사파이어 룸에는 벽면 고정형 칠판이 없으며, 빔프로젝터(HDMI 연결)와 이동식 화이트보드만 제공됩니다. 판서량이 많은 발표의 경우 발표 슬라이드 또는 태블릿 판서 도구를 미리 준비하시는 것을 권장합니다."
      }
    },
    access: {
      heading: { en: "Transportation & Access", kr: "교통 및 오시는 길" },
      items: [
        {
          label: { en: "GTX-A Line", kr: "GTX-A 킨텍스역" },
          detail: {
            en: "Within walking distance from GTX-A KINTEX Station (approx. 20 minutes from Seoul Station).",
            kr: "GTX-A 킨텍스역에서 도보 이동 가능 (서울역에서 약 20분 소요)."
          }
        },
        {
          label: { en: "Subway Line 3", kr: "지하철 3호선" },
          detail: {
            en: "Short taxi or bus ride from Juyeop Station or Daehwa Station (Seoul Subway Line 3).",
            kr: "주엽역 또는 대화역 하차 후 차량/버스로 단거리 이동."
          }
        },
        {
          label: { en: "Airports (ICN / GMP)", kr: "공항 접근 (인천 / 김포)" },
          detail: {
            en: "Direct airport limousine buses and taxis are available from both Incheon International Airport (ICN) and Gimpo International Airport (GMP).",
            kr: "인천국제공항(ICN) 및 김포국제공항(GMP)에서 공항 리무진 버스 및 택시로 편리하게 접근 가능합니다."
          }
        }
      ]
    },
    surroundings: {
      heading: { en: "Surroundings & Dining", kr: "주변 환경 및 편의시설" },
      body: {
        en: "Sono Calm Goyang sits right next to Ilsan Lake Park, offering a quiet winter walking route between sessions. A wide variety of restaurants and cafés are concentrated within easy walking distance around Ilsan Garosu-gil, One Mount, and the KINTEX district.",
        kr: "소노캄 고양은 일산호수공원과 바로 인접해 있어 세션 사이 산책과 휴식에 적합합니다. 또한 도보권(일산 가로수길, 원마운트, 킨텍스 일대)에 다양한 식당과 카페가 밀집해 있어 식사 및 다과에 편리합니다."
      }
    }
  },

  /**
   * Contact & Organizers — replace TBA entries when confirmed.
   */
  contact: {
    organizersHeading: { en: "Organizers", kr: "조직위원 (주최)" },
    organizers: [
      {
        name: { en: "Hyun Ho Lee", kr: "이현호 (Hyun Ho Lee)" },
        affiliation: {
          en: "University of Ulsan",
          kr: "울산대학교"
        }
      },
      {
        name: { en: "Sang Gyun Youn", kr: "윤상균 (Sang Gyun Youn)" },
        affiliation: {
          en: "Seoul National University",
          kr: "서울대학교"
        }
      }
    ],
    inquiryHeading: { en: "Inquiries", kr: "문의처" },
    email: "TBA", // e.g., "koas2027@example.ac.kr"
    emailNote: {
      en: "Contact email and registration inquiries will be posted here shortly.",
      kr: "문의용 이메일 및 세부 안내 연락처가 추후 게시될 예정입니다."
    },
    supportHeading: { en: "Support", kr: "후원" },
    support: {
      en: "This meeting is supported by the National Research Foundation of Korea (NRF) grant funded by the Korean government (MSIT) (NRF-RS-2025-00557662).",
      kr: "본 학술행사는 과학기술정보통신부(MSIT)의 재원으로 한국연구재단(NRF)의 지원을 받아 개최됩니다 (NRF-RS-2025-00557662)."
    }
  }
};
