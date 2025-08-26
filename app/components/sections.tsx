export function HeaderGNB() {
  return (
    <section id="gnb" className="sticky top-0 z-50 bg-white/80 backdrop-blur">
      <div className="container-max px-4 py-4 flex items-center justify-between">
        <div className="text-lg font-semibold">logo</div>
        <nav className="flex items-center gap-2">
          <button className="px-4 py-2 rounded-md bg-[#2DB400] text-white text-sm">네이버 예약하기</button>
          <button className="px-4 py-2 rounded-md bg-[#FAC336] text-gray-900 text-sm">카카오 상담하기</button>
          <button className="px-5 py-2 rounded-md bg-black text-white text-sm">상담 예약하기</button>
        </nav>
      </div>
    </section>
  );
}

export function HeroMainVisual() {
  return (
    <section id="hero" className="relative">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/images/figma/hero-ck_tci00580000004.png)" }}
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative container-max px-4 py-24 text-white">
        <h1 className="text-3xl md:text-5xl font-bold leading-tight">보존의 미학, 자연스러운 아름다움</h1>
        <p className="mt-4 text-base md:text-lg text-gray-200">
          작은 것부터 세심하게, 우리는 환자를 최우선으로 생각합니다.
        </p>
        <div className="mt-6 flex items-center gap-4 text-sm text-gray-200" aria-label="pagination">
          <span className="font-medium">01</span>
          <span>02 / 03</span>
        </div>
      </div>
    </section>
  );
}

export function BeforeAfterGallery() {
  return (
    <section id="before-after" className="py-16 md:py-24">
      <div className="container-max px-4">
        <h2 className="text-2xl md:text-3xl font-semibold">Before &amp; After</h2>
        <h3 className="mt-2 text-xl md:text-2xl font-bold">라미네이트</h3>
        <p className="mt-3 text-gray-600 max-w-3xl">
          이심당치과는 자연치를 최대한 보존하는 방향을 추구합니다. 개개인의 고유한 이미지에 따라
          본연의 치아에 최적화된 아름다움을 만들어냅니다.
        </p>
        <div className="mt-8 flex items-center gap-4">
          <button aria-label="previous" className="px-3 py-2 rounded-full border border-gray-200">Prev</button>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
            <img src="/images/figma/ba-ecbae.png" alt="Before & After 1" className="aspect-video rounded-xl object-cover w-full" />
            <img src="/images/figma/ba-7ec5.png" alt="Before & After 2" className="aspect-video rounded-xl object-cover w-full" />
            <img src="/images/figma/ba-5346.png" alt="Before & After 3" className="aspect-video rounded-xl object-cover w-full" />
            <img src="/images/figma/ba-3097.png" alt="Before & After 4" className="aspect-video rounded-xl object-cover w-full" />
          </div>
          <button aria-label="next" className="px-3 py-2 rounded-full border border-gray-200">Next</button>
        </div>
      </div>
    </section>
  );
}

export function HospitalIntro() {
  return (
    <section id="values" className="relative">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/images/figma/about-bg.png)" }}
      />
      <div className="absolute inset-0 bg-white/70" />
      <div className="relative container-max px-4 py-20">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-center">Important value</h2>
        <p className="mt-2 text-center text-gray-700">올바른 원칙주의 진료</p>
        <ul className="mt-8 grid md:grid-cols-2 gap-4 max-w-3xl mx-auto text-gray-800">
          <li>심미치료 20년 이상, 대표원장 직접 진료</li>
          <li>실제 환자 만족도 1위, 자연미와 기능을 동시에</li>
        </ul>
      </div>
    </section>
  );
}

export function StoryHighlight() {
  return (
    <section id="story" className="py-16 md:py-24">
      <div className="container-max px-4">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-right">;한 번으로 완벽하게</h2>
        <p className="mt-4 text-gray-700 text-right">
          언제나, 어디서나 아름다운 미소를 지키기 위한 선택. 당신에게 가장 적합한 솔루션을 제공합니다.
        </p>
      </div>
    </section>
  );
}

export function MedicalSubjects() {
  return (
    <section id="subjects" className="py-16 md:py-24 bg-gray-50">
      <div className="container-max px-4">
        <h2 className="text-2xl md:text-3xl font-semibold">진료분야</h2>
        <p className="mt-2 text-gray-600">환자분들을 위한 맞춤형 진료 시스템을 운영하고 있습니다.</p>
        <ul className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          <li className="p-6 rounded-xl bg-white shadow-sm">임플란트</li>
          <li className="p-6 rounded-xl bg-white shadow-sm">AOX (최소식립 전체틀니)</li>
          <li className="p-6 rounded-xl bg-white shadow-sm">전악 임플란트</li>
        </ul>
      </div>
    </section>
  );
}

export function EstheticProsthetics() {
  return (
    <section id="esthetic" className="py-16 md:py-24">
      <div className="container-max px-4 text-center max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-semibold">심미보철이란?</h2>
        <p className="mt-3 text-gray-600">
          치아 사이 벌어짐, 고르지 못한 배열, 파절 등을 심미보철 치료를 통해 기능과 심미를 개선합니다.
        </p>
      </div>
    </section>
  );
}

export function DoctorProfile() {
  return (
    <section id="doctor" className="py-16 md:py-24">
      <div className="container-max px-4 grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold">Our Story</h2>
          <p className="mt-3 text-gray-600">
            임플란트 수술 및 심미 보철/교정치료에 특화된 병원입니다. 환자분의 말씀에 귀 기울이며 최선을 다합니다.
          </p>
          <div className="mt-6">
            <h3 className="text-xl font-bold">대표원장 서 재 현</h3>
            <ul className="mt-2 list-disc list-inside text-gray-700">
              <li>SCD임플란트 연수회 회장</li>
              <li>고려대학교 임상치의학 대학원</li>
              <li>심미수복학 인정의</li>
            </ul>
          </div>
        </div>
        <div>
          <img src="/images/figma/doctor-photo-1.png" alt="대표원장 사진" className="w-full h-auto rounded-2xl object-cover" />
        </div>
      </div>
    </section>
  );
}

export function InfoAndFooter() {
  return (
    <section id="info-footer" className="bg-gray-50">
      <div className="container-max px-4 py-16 grid md:grid-cols-2 gap-10">
        <div>
          <h3 className="text-xl font-semibold">오시는 길</h3>
          <p className="mt-2 text-gray-700">대구 달서구 조암로 25 3층 서울바른플란트치과의원</p>
          <p className="text-gray-700">0507.1429.0389</p>
          <div className="mt-4 aspect-video rounded-xl overflow-hidden bg-gray-200">
            <img src="/images/figma/contact-image.png" alt="약도" className="w-full h-full object-cover" />
          </div>
        </div>
        <footer className="md:justify-self-end">
          <div className="text-lg font-semibold">logo</div>
          <nav className="mt-2">
            <a href="#" className="text-sm text-gray-600 hover:text-gray-900">개인정보보처리방침</a>
          </nav>
          <div className="mt-4 text-sm text-gray-700 space-y-1">
            <p>이메일 : contact@isimdang.co.kr</p>
            <p>전화 : 053-422-1000</p>
            <p>사업자번호 : 243-61-00817</p>
            <p className="text-gray-500">© ISIMDANG DENTAL CLINIC All right reserved.</p>
          </div>
        </footer>
      </div>
    </section>
  );
} 