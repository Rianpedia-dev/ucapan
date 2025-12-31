import { Heart } from 'lucide-react'

const Countdown = () => {
    return (
        <section className="countdown-section">
            <h3>Kita sudah bersama</h3>
            <div className="countdown">
                <div className="countdown-item">
                    <span className="countdown-number">365</span>
                    <span className="countdown-label">Hari</span>
                </div>
                <Heart className="countdown-heart" size={30} color="#ff6b9d" fill="#ff6b9d" />
                <div className="countdown-item">
                    <span className="countdown-number">∞</span>
                    <span className="countdown-label">Cinta</span>
                </div>
            </div>
        </section>
    )
}

export default Countdown
