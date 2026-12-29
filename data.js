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
      en: "Tuesday, January 12, 2027 (13:00) – Wednesday, January 13, 2027 (18:00)",
      kr: "2027년 1월 12일(화) 13:00 – 1월 13일(수) 18:00"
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
          en: "All times are in Korea Standard Time (KST, UTC+9).",
          kr: "모든 일정은 한국 표준시(KST) 기준입니다."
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
          en: "11 Lecture Sessions (7 Speakers) + Discussions",
          kr: "11개 발표 세션 (연사 7명) + 자유 토론"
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
      role: null,
      isInvited: false,
      duration: {
        en: "90 min (2 sessions)",
        kr: "90분 (2개 세션)"
      },
      title: {
        en: "Operator algebras arising from the Thompson group $V$",
        kr: "Operator algebras arising from the Thompson group $V$"
      },
      abstract: {
        en: "The Thompson group $V$ is one of the earliest examples of an infinite finitely presented simple group and has been studied from various perspectives. In this talk, I will first review the definitions and basic properties of the Thompson groups and their canonical actions. I will then present my work on operator algebras arising from the Thompson group $V$ and its canonical action. As time permits, I will discuss KMS states on the reduced crossed product, the non-fullness of the associated crossed product von Neumann algebra, and the selflessness of the reduced group $\\mathrm{C}^*$-algebra.",
        kr: "The Thompson group $V$ is one of the earliest examples of an infinite finitely presented simple group and has been studied from various perspectives. In this talk, I will first review the definitions and basic properties of the Thompson groups and their canonical actions. I will then present my work on operator algebras arising from the Thompson group $V$ and its canonical action. As time permits, I will discuss KMS states on the reduced crossed product, the non-fullness of the associated crossed product von Neumann algebra, and the selflessness of the reduced group $\\mathrm{C}^*$-algebra."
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
      role: null,
      isInvited: false,
      duration: {
        en: "90 min (2 sessions)",
        kr: "90분 (2개 세션)"
      },
      title: {
        en: "Distortion in groups of generalized piecewise-linear transformations",
        kr: "Distortion in groups of generalized piecewise-linear transformations"
      },
      abstract: {
        en: "The notion of distorted elements was introduced by Gromov in a Geometric Group Theory context. The study of this notion can be done using dynamical techniques. Briefly, we will describe basic properties and open questions. Then, we will state partial results on a question of Andres Navas: Given a compact manifold $M$, we wonder how the notion of distortion change when we consider the groups $\\mathrm{Diff}^r_+(M)$ and $\\mathrm{Diff}^s_+(M)$ where $s>r$.\n\nFor the second part, we consider a similar problem: for every natural number $n$, we consider the subgroup $R_n$ of $\\mathrm{Homeo}_+(I)$ made by the elements that are linear except for a subset whose Cantor-Bendixson rank is less than or equal to $n$. These groups of generalized piecewise-linear transformations yield an ascending chain of groups as we increase $n$. We study how the notion of distorted elements changes along this chain.",
        kr: "The notion of distorted elements was introduced by Gromov in a Geometric Group Theory context. The study of this notion can be done using dynamical techniques. Briefly, we will describe basic properties and open questions. Then, we will state partial results on a question of Andres Navas: Given a compact manifold $M$, we wonder how the notion of distortion change when we consider the groups $\\mathrm{Diff}^r_+(M)$ and $\\mathrm{Diff}^s_+(M)$ where $s>r$.\n\nFor the second part, we consider a similar problem: for every natural number $n$, we consider the subgroup $R_n$ of $\\mathrm{Homeo}_+(I)$ made by the elements that are linear except for a subset whose Cantor-Bendixson rank is less than or equal to $n$. These groups of generalized piecewise-linear transformations yield an ascending chain of groups as we increase $n$. We study how the notion of distorted elements changes along this chain."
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
        en: "Dimension-free estimates for general Riesz transforms.",
        kr: "Dimension-free estimates for general Riesz transforms."
      },
      abstract: {
        en: "Dimension-free estimates for Riesz transforms constitute a classical problem in harmonic analysis. In the early 1970s, Gundy--Varopoulos and Stein independently established dimension-free $L_p$ estimates for the vector Riesz transform on Euclidean spaces. Meyer formulated the analogous problem in the general framework of Markov semigroups and obtained two-sided estimates for the Ornstein-Uhlenbeck semigroup on Gaussian spaces. Subsequently, Bakry revealed a close connection between Riesz transform estimates and curvature conditions. In the noncommutative setting, Junge and Mei established the lower Riesz transform estimate under the assumptions of nonnegative curvature and the existence of a Markov dilation. Many others have also made significant contributions to the development of this theory, including Duoandikoetxea--Rubio de Francia, Pisier, Lust-Picard, Junge-Mei-Parcet, etc....\n\nIn this talk, I will briefly review these developments and present our recent progress on symmetric quantum sub-Markov semigroups $T_t = e^{-tA}$ on general semifinite von Neumann algebras. We show that a natural gradient estimate implies the dimension-free two-sided Riesz transform inequalities \\[ \\| A^{1/2}x \\|_p \\approx_p \\max \\{ \\| \\Gamma(x, x)^{1/2} \\|_p, \\| \\Gamma(x^*, x^*)^{1/2} \\|_p \\}, \\quad 2 \\leq p < \\infty, \\] with constants depending only on $p$. In particular, the lower estimate holds without any curvature or Markov dilation assumption whenever the right-hand side is well defined and finite. \n\nThis talk is based on joint work with Hao Zhang.",
        kr: "Dimension-free estimates for Riesz transforms constitute a classical problem in harmonic analysis. In the early 1970s, Gundy--Varopoulos and Stein independently established dimension-free $L_p$ estimates for the vector Riesz transform on Euclidean spaces. Meyer formulated the analogous problem in the general framework of Markov semigroups and obtained two-sided estimates for the Ornstein-Uhlenbeck semigroup on Gaussian spaces. Subsequently, Bakry revealed a close connection between Riesz transform estimates and curvature conditions. In the noncommutative setting, Junge and Mei established the lower Riesz transform estimate under the assumptions of nonnegative curvature and the existence of a Markov dilation. Many others have also made significant contributions to the development of this theory, including Duoandikoetxea--Rubio de Francia, Pisier, Lust-Picard, Junge-Mei-Parcet, etc....\n\nIn this talk, I will briefly review these developments and present our recent progress on symmetric quantum sub-Markov semigroups $T_t = e^{-tA}$ on general semifinite von Neumann algebras. We show that a natural gradient estimate implies the dimension-free two-sided Riesz transform inequalities \\[ \\| A^{1/2}x \\|_p \\approx_p \\max \\{ \\| \\Gamma(x, x)^{1/2} \\|_p, \\| \\Gamma(x^*, x^*)^{1/2} \\|_p \\}, \\quad 2 \\leq p < \\infty, \\] with constants depending only on $p$. In particular, the lower estimate holds without any curvature or Markov dilation assumption whenever the right-hand side is well defined and finite. \n\nThis talk is based on joint work with Hao Zhang."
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
        en: "45 min",
        kr: "45분"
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
        en: "50 min",
        kr: "50분"
      },
      title: {
        en: "Recent results on properties of $q$-Gaussian algebras",
        kr: "Recent results on properties of $q$-Gaussian algebras"
      },
      abstract: {
        en: "The $q$-deformed CCR algebras are C* algebras defined by deforming the canonical commutation and anti-commutation relations. These algebras have a \"Fock representation\" on a twisted Fock space similar to the original CCR or CAR Fock space representation. From this representation, we can consider the C*-sub-algebra generated by the real parts of creation operators from a fixed real subspace. These algebras are known as $q$-Gaussian algebras, which are well studied and have many different generalizations, for example mixed $q$-Gaussian algebras, Yang-Baxter deformed algebras, or $q$-Araki Woods algebras. In this talk, I will give an overview of the definition of the $q$-Gaussian algebras and how they generalize to Yang-Baxter deformed algebras. Then I will discuss some recent developments in properties of these algebras and some isomorphism / non-isomorphism results.",
        kr: "The $q$-deformed CCR algebras are C* algebras defined by deforming the canonical commutation and anti-commutation relations. These algebras have a \"Fock representation\" on a twisted Fock space similar to the original CCR or CAR Fock space representation. From this representation, we can consider the C*-sub-algebra generated by the real parts of creation operators from a fixed real subspace. These algebras are known as $q$-Gaussian algebras, which are well studied and have many different generalizations, for example mixed $q$-Gaussian algebras, Yang-Baxter deformed algebras, or $q$-Araki Woods algebras. In this talk, I will give an overview of the definition of the $q$-Gaussian algebras and how they generalize to Yang-Baxter deformed algebras. Then I will discuss some recent developments in properties of these algebras and some isomorphism / non-isomorphism results."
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
        en: "50 min",
        kr: "50분"
      },
      title: {
        en: "Characterizations of amenable $W^*$-dynamical systems via Furstenberg entropy",
        kr: "Characterizations of amenable $W^*$-dynamical systems via Furstenberg entropy"
      },
      abstract: {
        en: "For countable discrete groups with the property rapid decay (RD), B. Anderson-Sackaney et al. characterize amenable actions on stationary spaces via Furstenberg entropy. In this talk, we will consider characterizations of amenable $W^*$-dynamical systems. To consider the appropriate Furstenberg entropy, we will first briefly introduce the noncommutative entropy theory introduced by Das and Peterson, which has been further developed by Zhou. We will then show that for countable groups with property RD, amenability of a $W^*$-dynamical system implies maximal Furstenberg entropy. Conversely, for general countable groups, we will show that maximal Furstenberg entropy implies amenability under a suitable assumption, in particular, when the state on the underlying von Neumann algebra is tracial. We will also provide a counterexample showing that, unlike in the classical case, this converse implication can fail without this additional assumption. Finally, we will briefly remark on the corresponding results for discrete quantum group actions. This talk is primarily based on joint work with Hun Hee Lee and Ebrahim Samei, along with related joint work with Benjamin Anderson-Sackaney.",
        kr: "For countable discrete groups with the property rapid decay (RD), B. Anderson-Sackaney et al. characterize amenable actions on stationary spaces via Furstenberg entropy. In this talk, we will consider characterizations of amenable $W^*$-dynamical systems. To consider the appropriate Furstenberg entropy, we will first briefly introduce the noncommutative entropy theory introduced by Das and Peterson, which has been further developed by Zhou. We will then show that for countable groups with property RD, amenability of a $W^*$-dynamical system implies maximal Furstenberg entropy. Conversely, for general countable groups, we will show that maximal Furstenberg entropy implies amenability under a suitable assumption, in particular, when the state on the underlying von Neumann algebra is tracial. We will also provide a counterexample showing that, unlike in the classical case, this converse implication can fail without this additional assumption. Finally, we will briefly remark on the corresponding results for discrete quantum group actions. This talk is primarily based on joint work with Hun Hee Lee and Ebrahim Samei, along with related joint work with Benjamin Anderson-Sackaney."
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
          time: "13:10–13:55",
          type: "session",
          title: { en: "Session 1", kr: "Session 1" },
          speakerId: "dinamarca-opazo",
          speaker: null
        },
        {
          time: "13:55–14:00",
          type: "break",
          title: { en: "Short break", kr: "짧은 휴식 (Short break)" },
          speaker: null
        },
        {
          time: "14:00–14:45",
          type: "session",
          title: { en: "Session 2", kr: "Session 2" },
          speakerId: "dinamarca-opazo",
          speaker: null
        },
        {
          time: "14:45–15:05",
          type: "coffee",
          title: { en: "Coffee break", kr: "커피 브레이크 (Coffee break)" },
          speaker: null
        },
        {
          time: "15:05–15:55",
          type: "session",
          title: { en: "Session 3 (50 min)", kr: "Session 3 (50분)" },
          speakerId: "br-jang",
          speaker: null
        },
        {
          time: "15:55–16:05",
          type: "break",
          title: { en: "Break", kr: "휴식 (Break)" },
          speaker: null
        },
        {
          time: "16:05–16:50",
          type: "session",
          title: { en: "Session 4", kr: "Session 4" },
          speakerId: "arimoto",
          speaker: null
        },
        {
          time: "16:50–16:55",
          type: "break",
          title: { en: "Short break", kr: "짧은 휴식 (Short break)" },
          speaker: null
        },
        {
          time: "16:55–17:40",
          type: "session",
          title: { en: "Session 5", kr: "Session 5" },
          speakerId: "arimoto",
          speaker: null
        },
        {
          time: "17:40–18:00",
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
          time: "09:30–10:15",
          type: "session",
          title: { en: "Session 6", kr: "Session 6" },
          speakerId: "matsuda",
          speaker: null
        },
        {
          time: "10:15–10:20",
          type: "break",
          title: { en: "Short break", kr: "짧은 휴식 (Short break)" },
          speaker: null
        },
        {
          time: "10:20–11:05",
          type: "session",
          title: { en: "Session 7", kr: "Session 7" },
          speakerId: "matsuda",
          speaker: null
        },
        {
          time: "11:05–11:20",
          type: "coffee",
          title: { en: "Coffee break", kr: "커피 브레이크 (Coffee break)" },
          speaker: null
        },
        {
          time: "11:20–12:10",
          type: "session",
          title: { en: "Session 8 (50 min)", kr: "Session 8 (50분)" },
          speakerId: "dh-kim",
          speaker: null
        },
        {
          time: "12:10–14:10",
          type: "meal",
          title: { en: "Lunch", kr: "점심 식사 (Lunch)" },
          speaker: null
        },
        {
          time: "14:10–14:55",
          type: "session",
          title: { en: "Session 9", kr: "Session 9" },
          speakerId: "xu",
          speaker: null
        },
        {
          time: "14:55–15:00",
          type: "break",
          title: { en: "Short break", kr: "짧은 휴식 (Short break)" },
          speaker: null
        },
        {
          time: "15:00–15:45",
          type: "session",
          title: { en: "Session 10", kr: "Session 10" },
          speakerId: "xu",
          speaker: null
        },
        {
          time: "15:45–16:05",
          type: "coffee",
          title: { en: "Coffee break", kr: "커피 브레이크 (Coffee break)" },
          speaker: null
        },
        {
          time: "16:05–16:50",
          type: "session",
          title: { en: "Session 11 (45 min)", kr: "Session 11 (45분)" },
          speakerId: "kh-kim",
          speaker: null
        },
        {
          time: "16:50–18:00",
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
