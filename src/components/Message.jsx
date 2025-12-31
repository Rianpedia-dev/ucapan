import { Calendar, Heart } from 'lucide-react'

const Message = () => {
    return (
        <section className="message-section">
            <div className="message-card">
                <Calendar className="message-icon" size={50} color="#ff6b9d" />
                <h2>Sayangku,</h2>
                <p>
                    Di detik-detik terakhir tahun ini, aku ingin berhenti sejenak—bukan hanya untuk mengingat semua momen indah yang kita lewati,
                    tapi juga untuk bersyukur: karena di antara jutaan kemungkinan di dunia ini, Tuhan memilihmu untuk berjalan di sampingku.
                </p>
                <p>
                    Tahun ini, kamu bukan hanya membuatku tersenyum lebih sering—
                    kamu mengajarkanku arti kehadiran yang tenang, cinta yang tak perlu ribut, dan kebahagiaan yang sederhana tapi mendalam.
                    Dalam diam, dalam tawa, bahkan dalam diam yang nyaman—semuanya terasa seperti rumah.
                </p>
                <p>
                    Selamat Tahun Baru, sayang.
                    Semoga di 2026 ini, kita terus menulis kisah yang tak hanya indah di kenangan,
                    tapi juga kuat di komitmen, hangat di kebersamaan, dan penuh harap di setiap langkah.
                </p>
                <p>
                    Aku berjanji:
                    Tak hanya menjadi saksi perjalananmu—tapi juga tempatmu berlabuh,
                    teman yang setia mendengar, dan tangan yang selalu siap menggenggam erat saat dunia terasa berat.
                </p>
                <p>
                    Karena bagiku, tahun baru yang sempurna bukan diukur dari petasan atau resolusi—
                    tapi dari kepastian bahwa aku masih bisa memelukmu saat jarum jam berganti.
                </p>
                <div className="signature">
                    <Heart size={20} color="#ff6b9d" fill="#ff6b9d" />
                    <span>Dengan seluruh cinta yang tumbuh setiap hari,</span>
                    <span className="name">— Jemi ❤️</span>
                </div>
            </div>
        </section>
    )
}

export default Message
