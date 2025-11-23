function SocialButton({ icon, alt, onClick }) {
  return (
    <button className="social-btn" onClick={onClick}>
      <img src={icon} alt={alt} />
    </button>
  );
}
export default SocialButton;
