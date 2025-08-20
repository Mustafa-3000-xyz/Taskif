
export default function Img_And_Title({ imgWidth, title, imgSrc }) {
    return <div
            className="d-flex flex-column align-items-center text-center mb-1 mt-2"
        >
        <img loading="lazy" className="h-100 w-100 rounded-2" src={imgSrc} alt="" style={{ maxWidth: imgWidth }} />
        <span className=" fw-medium mt-2">{title}</span>
    </div>
}