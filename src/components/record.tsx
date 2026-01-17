const Record = ({ record } : { record: number }) => {
  return (
    <span className="absolute top-16 right-20 text-white z-[100]">Mayor puntaje: <span>{record}</span></span>
  )
}

export default Record