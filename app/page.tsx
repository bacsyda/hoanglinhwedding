import Interactions from "@/components/Interactions";
import Countdown from "@/components/Countdown";
import Gallery from "@/components/Gallery";
import Rsvp from "@/components/Rsvp";
import GiftBox from "@/components/GiftBox";
import { MAP_BRIDE, MAP_GROOM } from "@/lib/config";
import { img } from "@/lib/media";
import { getPhones } from "@/lib/settings";
import { telHref } from "@/lib/phone";

// Dựng sẵn, tự làm mới mỗi 5 phút; khi lưu số ở /admin thì làm mới ngay (revalidatePath)
export const revalidate = 300;

function PinIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 2c-4.41 0-8 3.59-8 8c-.03 6.44 7.12 11.6 7.42 11.82c.17.12.38.19.58.19s.41-.06.58-.19c.3-.22 7.45-5.37 7.42-11.82c0-4.41-3.59-8-8-8m0 12c-2.21 0-4-1.79-4-4s1.79-4 4-4s4 1.79 4 4s-1.79 4-4 4" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="m19.23 15.26l-2.54-.29a1.99 1.99 0 0 0-1.64.57l-1.84 1.84a15.05 15.05 0 0 1-6.59-6.59l1.85-1.85c.43-.43.64-1.03.57-1.64l-.29-2.52a2 2 0 0 0-1.99-1.77H5.03c-1.13 0-2.07.94-2 2.07c.53 8.54 7.36 15.36 15.89 15.89c1.13.07 2.07-.87 2.07-2v-1.73c.01-1.01-.75-1.86-1.76-1.98" />
    </svg>
  );
}

export default async function Home() {
  const phones = await getPhones();
  return (
    <>
      <Interactions />
      <main>
        <div
          className="fixed z-0 top-0 left-0 bottom-0 w-full uk-background-cover opacity-80"
          style={{ backgroundImage: `url(${img("images/texture-2.jpg", 1000)})` }}
        />

        {/* HERO */}
        <div className="intro">
          <section className="hero" aria-label="Lời mời">
            <div className="hero-top h-full w-full">
              <div className="l relative h-full w-full flex items-center justify-center">
                <div className="script3 names" aria-label="Việt Hoàng và Diệp Linh">
                  <span className="n1">Việt Hoàng</span> <span className="pl">+</span> <span className="n2">Diệp Linh</span>
                </div>
              </div>
              <div className="r">
                <div className="std script text-base-content">Save <span className="script3">The</span> Date</div>
                <figure className="ph" data-label="Ảnh cưới chính">
                  <img src={img("images/BDC_9865.jpg", 900)} alt="Ảnh cưới Việt Hoàng và Diệp Linh" />
                  <i className="door"></i>
                </figure>
                <div className="info">
                  <div className="big-date">
                    <b className="primary" data-anim="zoom-in" data-delay="900">12</b>
                    <span>Tháng 12<br />2026</span>
                  </div>
                  <p style={{ margin: "0 0 16px" }}>10h00 Thứ Bảy</p>
                  <div className="venue">Lễ Thành Hôn Tại Tư gia Nhà Trai</div>
                  <p className="addr">10h ngày 11/12/2026 tại tư gia nhà gái: Lễ vu quy</p>
                </div>
              </div>
            </div>

            <a className="btn more flex items-center justify-center" id="openBtn" href="#couple" aria-label="Mở thiệp và bật nhạc">
              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                <title>arrow-down</title>
                <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m7 14l5 5l5-5m-5 5V5" />
              </svg>
            </a>
          </section>
        </div>

        {/* CÔ DÂU CHÚ RỂ */}
        <section className="couple relative" id="couple">
          <h2>THE WEDDING OFF</h2>
          <div className="pair flex flex-column">
            <figure className="person bride" style={{ margin: 0 }}>
              <div className="flex w-full flex-column">
                <div className="bride-cap">
                  <div className="ph pp" data-anim="zoom-in" data-label="Ảnh cô dâu" style={{ borderRadius: "120px 0 0 0" }}>
                    <img src={img("images/BDC_0121.jpg", 700)} alt="Diệp Linh" />
                  </div>
                  <div className="script3 flex items-center justify-center" data-anim="behind" aria-hidden="true">The Bride</div>
                </div>
                <figcaption className="cap-l">Diệp Linh</figcaption>
              </div>
            </figure>
            <figure className="person groom w-full">
              <div className="flex w-full flex-column items-end">
                <div className="ph pp" data-anim="zoom-in" data-label="Ảnh chú rể" style={{ borderRadius: "0 120px 0 0" }}>
                  <img src={img("images/BDC_9778.jpg", 700)} alt="Việt Hoàng" />
                </div>
                <figcaption className="cap-r">Việt Hoàng</figcaption>
              </div>
            </figure>
          </div>
        </section>

        {/* TƯ GIA */}
        <section className="families relative">
          <div className="fam">
            <div className="ev">
              <h3 className="script">Tư Gia Nhà Gái</h3>
              <div className="lined"></div>
              <div>10h00</div>
              <div className="dt"><b>Thứ Sáu</b><i>11</i><i>/</i><i>12</i><b>2026</b></div>
              <p className="lunar">03/11/2026 (âm lịch)</p>
              <p>Trung tâm tiệc cưới &amp; sự kiện Minh Hùng<br />(đ/c Cuối đường Vũ Quỳnh – phường Từ Niêm – TP. Hà Nội)</p>
              <div className="flex items-center justify-center btnn">
                <a className="btn" href={MAP_BRIDE} target="_blank" rel="noopener"><PinIcon />Bản đồ</a>
                {phones.bride && <a className="btn navy" href={telHref(phones.bride)}><PhoneIcon />Gọi điện</a>}
              </div>
            </div>
            <figure className="ph" data-anim="fly-right" data-label="Ảnh nhà gái">
              <img src={img("images/BDC_0343-e1795704093176.jpg", 700)} alt="" />
            </figure>
          </div>

          <div className="fam rev">
            <div className="ev">
              <h3 className="script">Tư Gia Nhà Trai</h3>
              <div className="lined"></div>
              <div>10h00</div>
              <div className="dt"><b>Thứ Bảy</b><i>12</i><i>/</i><i>12</i><b>2026</b></div>
              <p className="lunar">04/11/2026 (âm lịch)</p>
              <p>Nhà văn hóa Thôn Bình Minh Xã Xuân Hưng – tỉnh Ninh Bình</p>
              <div className="flex items-center justify-center btnn">
                <a className="btn" href={MAP_GROOM} target="_blank" rel="noopener"><PinIcon />Bản đồ</a>
                {phones.groom && <a className="btn navy" href={telHref(phones.groom)}><PhoneIcon />Gọi điện</a>}
              </div>
            </div>
            <figure className="ph" data-anim="fly-left" data-label="Ảnh nhà trai">
              <img src={img("images/BDC_9118.jpg", 700)} alt="" />
            </figure>
          </div>
        </section>

        {/* ĐẾM NGƯỢC + SỰ KIỆN CHÍNH */}
        <section className="split relative">
          <div className="cdwrap">
            <figure className="ph" data-label="Ảnh couple">
              <img src={img("images/BDC_0273.jpg", 900)} alt="" />
            </figure>
            <Countdown />
          </div>
          <div className="dark-side">
            <div className="dark">
              <div className="t">10:00</div>
              <div className="row">
                <b data-anim="zoom-in">12</b>
                <span data-anim="fade-left" data-delay="250"><strong>Thứ Bảy</strong><br />Tháng 12<br />2026</span>
              </div>
              <div>
                <svg xmlns="http://www.w3.org/2000/svg" className="text-primary mx-auto font-thin" width="40" height="40" viewBox="0 0 14 14" aria-hidden="true">
                  <g fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.179 6.011L4.114.881l3.653 1.04l-1.062 5.38a2.362 2.362 0 1 1-4.526-1.29m1.563 3.104l-1.074 3.766m-1.484-.424l2.967.846" />
                    <path d="m3.148 3.438l4.086 1.175" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.567 8.963a2.362 2.362 0 0 0 3.255-2.952L9.885.881l-.576.163m.949 8.071l1.074 3.766m1.484-.424l-2.967.846m1.003-9.853l-1.669.48" />
                  </g>
                </svg>
              </div>
              <div>
                <div className="venue">Lễ Thành Hôn Tại Tư gia Nhà Trai</div>
                <p className="addr">10h ngày 11/12/2026 tại tư gia nhà gái: Lễ vu quy</p>
              </div>
              <a className="btn" href={MAP_GROOM} target="_blank" rel="noopener"><PinIcon />Xem bản đồ</a>
            </div>
          </div>
        </section>

        <Gallery />
        <Rsvp />
        <GiftBox />

        {/* CẢM ƠN */}
        <section className="thanks relative" style={{ backgroundImage: `url(${img("images/album/BDC_9618.jpg", 1600)})` }}>
          <div className="cover bg-black20 text-white!"></div>
          <div className="relative">
            <div className="script" data-anim="fade-up">Thank you</div>
            <p data-anim="fade-up" data-delay="250">Sự hiện diện của quý vị là niềm vui và vinh hạnh cho gia đình chúng tôi. Chân thành cảm ơn!</p>
          </div>
        </section>
      </main>
    </>
  );
}
