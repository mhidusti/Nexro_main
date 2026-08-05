"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

const coins = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    icon: "₿",
    price: "61,856",
    change: "+4.2%",
    volume: "$2.4B",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    icon: "◆",
    price: "1,707",
    change: "+2.7%",
    volume: "$980M",
  },
  {
    name: "Tether",
    symbol: "USDT",
    icon: "$",
    price: "0.999",
    change: "0.0%",
    volume: "$5.2B",
  },
  {
    name: "BNB",
    symbol: "BNB",
    icon: "⬡",
    price: "563",
    change: "+3.0%",
    volume: "$720M",
  },
  {
    name: "USDC",
    symbol: "USDC",
    icon: "$",
    price: "0.999",
    change: "0.0%",
    volume: "$430M",
  },
  {
    name: "XRP",
    symbol: "XRP",
    icon: "✕",
    price: "1.10",
    change: "+5.3%",
    volume: "$890M",
  },
];


function generateMiniChart() {
  return Array.from({ length: 25 }).map(() =>
    Math.random() * 100
  );
}


export default function UltraGalaxyMarket() {

  const data = useMemo(() => {
    return coins.map((coin)=>({
      ...coin,
      chart: generateMiniChart()
    }));
  }, []);


  return (

    <div className="
      min-h-screen w-full
      bg-[var(--bg-secondary)]
      text-[var(--text-primary)]
      px-6 py-12
      relative overflow-hidden
    ">


      {/* galaxy glow */}
      <div className="
        absolute top-0 left-1/2
        -translate-x-1/2
        w-[600px] h-[300px]
        bg-cyan-500/10
        blur-[120px]
      "/>



      {/* HEADER */}
      <div className="relative mb-10">

        <h1 className="
          text-3xl
          tracking-[6px]
          font-semibold
          text-cyan-300
        ">
          ULTRA GALAXY MARKET
        </h1>


        <p className="
          text-[var(--text-primary)]/40
          text-sm
          mt-3
        ">
          Crypto Market Overview • Live Trading Data
        </p>


        <div className="
          flex gap-3 mt-5
        ">

          <div className="
            bg-[var(--card-bg)]
            border border-[var(--card-border)]
            px-4 py-3
            rounded-xl
          ">
            <p className="text-xs text-[var(--text-primary)]/40">
              Market Cap
            </p>
            <p className="text-sm">
              $2.4T
            </p>
          </div>


          <div className="
            bg-[var(--card-bg)]
            border border-[var(--card-border)]
            px-4 py-3
            rounded-xl
          ">
            <p className="text-xs text-[var(--text-primary)]/40">
              BTC Dominance
            </p>
            <p className="text-sm">
              52.4%
            </p>
          </div>

        </div>

      </div>



      {/* TABLE */}

      <div className="
        relative
        bg-[var(--card-bg)]
        border border-[var(--card-border)]
        rounded-2xl
        overflow-hidden
      ">


        {/* titles */}

        <div className="
          grid grid-cols-6
          px-6 py-4
          text-xs
          text-[var(--text-primary)]/40
          border-b border-[var(--card-border)]
        ">

          <span>Asset</span>
          <span>Price</span>
          <span>24h Change</span>
          <span>Chart</span>
          <span>Volume</span>
          <span></span>

        </div>



        {
          data.map((coin,i)=>(

            <motion.div

              key={coin.symbol}

              initial={{
                opacity:0,
                y:15
              }}

              animate={{
                opacity:1,
                y:0
              }}

              transition={{
                delay:i*0.05
              }}

              className="
                grid grid-cols-6
                items-center
                px-6 py-5
                border-b
                border-[var(--border-muted)]
                hover:bg-[var(--card-bg)]
                transition
              "

            >



              {/* coin */}

              <div className="
                flex items-center gap-3
              ">

                <div className="
                  w-10 h-10
                  rounded-full
                  bg-cyan-500/10
                  border border-cyan-400/20
                  flex items-center justify-center
                  text-cyan-300
                ">
                  {coin.icon}
                </div>


                <div>

                  <p className="text-sm">
                    {coin.name}
                  </p>

                  <p className="
                    text-xs
                    text-[var(--text-primary)]/40
                  ">
                    {coin.symbol}
                  </p>

                </div>

              </div>



              {/* price */}

              <div className="
                text-cyan-200
                text-sm
              ">
                ${coin.price}
              </div>



              {/* change */}

              <div className={`
                text-sm
                ${
                  coin.change.includes("+")
                  ?
                  "text-green-400"
                  :
                  "text-[var(--text-primary)]/40"
                }
              `}>
                {coin.change}
              </div>




              {/* chart */}

              <div className="
                flex
                items-end
                gap-[2px]
                h-8
              ">

                {
                  coin.chart.map((h,index)=>(

                    <div
                      key={index}
                      className="
                        w-[3px]
                        bg-cyan-400/40
                        rounded
                      "
                      style={{
                        height:`${h/4}px`
                      }}
                    />

                  ))
                }

              </div>



              {/* volume */}

              <div className="
                text-sm
                text-[var(--text-primary)]/60
              ">
                {coin.volume}
              </div>




              {/* action */}

              <button
                className="
                  justify-self-end
                  px-4 py-2
                  rounded-lg
                  text-xs
                  bg-cyan-500/10
                  border border-cyan-400/30
                  text-cyan-300
                  hover:bg-cyan-500/20
                  transition
                "
              >
                Trade
              </button>



            </motion.div>

          ))
        }


      </div>


    </div>
  );
}