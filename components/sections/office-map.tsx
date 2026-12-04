const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.07332596304!2d72.8846980114654!3d19.104438882031296!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c856a7d54355%3A0x6a88c38386e7f251!2sDatagami!5e0!3m2!1sen!2sin!4v1796322112759!5m2!1sen!2sin'

export function OfficeMap() {
  return (
    <iframe
      src={MAP_EMBED_URL}
      title="Datagami office on Google Maps"
      className="block w-full h-80 md:h-[450px] border-0"
      allowFullScreen
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  )
}
