import "./styles/Left/between.css"

const Between = () => {
  return (
    <div id="bf">
        <div id="icnn">
       <div className="relative w-60 h-60">
  {/* Outer gradient ring */}
  <div
    className="w-full h-full rounded-full"
    style={{
      background: `conic-gradient(
        #22c55e 0% 25%,
        #eab308 25% 50%,
        #3b82f6 50% 75%,
        #6366f1 75% 100%
      )`
    }}
  ></div>

  {/* Inner circle */}
  <div className="absolute inset-4 bg-white rounded-full flex flex-col items-center justify-center">
    <span className="text-3xl font-bold">37%</span>
    <span className="text-gray-500 text-m">BTC</span>
  </div>
</div></div>

    </div>
  )
}

export default Between