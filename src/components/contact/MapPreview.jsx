export default function MapPreview() {
  return (
    <div className="overflow-hidden rounded-xl shadow-sm ring-1 ring-dark/5">
      <div className="aspect-[16/9] bg-gradient-to-br from-primary/5 to-secondary/5 lg:aspect-auto lg:h-full lg:min-h-[400px]">
        <iframe
          title="JNKVV Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3665.5!2d79.95!3d23.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDA5JzAwLjAiTiA3OcKwNTcnMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
          width="100%"
          height="100%"
          style={{ minHeight: '400px' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="border-0"
        />
      </div>
    </div>
  )
}
