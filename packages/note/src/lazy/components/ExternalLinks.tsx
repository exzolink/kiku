import { useAnkiFieldContext } from "#/src/contexts/AnkiFieldsContext";
import { useCtxContext } from "#/src/contexts/CtxContext";
import { useGeneralContext } from "#/src/contexts/GeneralContext";
import { ErrorBoundary, Show } from "solid-js";

export function ExternalLinks() {
  const { $general } = useGeneralContext();
  const ctx = useCtxContext();

  return (
    <ErrorBoundary fallback={<DefaultExternalLinks />}>
      <Show when={$general.plugin?.ExternalLinks} fallback={<DefaultExternalLinks />}>
        {(get) => {
          const ExternalLinks = get();
          return <ExternalLinks ctx={ctx} DefaultExternalLinks={DefaultExternalLinks} />;
        }}
      </Show>
    </ErrorBoundary>
  );
}

function DefaultExternalLinks() {
  const { $ankiFields } = useAnkiFieldContext();

  return (
    <>
      <a
        href={(() => {
          const url = new URL("https://jpdb.io/search");
          url.searchParams.set("q", $ankiFields.Expression);
          return url.toString();
        })()}
        target="_blank"
        rel="noopener"
      >
        <img
          class="size-5 object-contain rounded-xs"
          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAAXNSR0IB2cksfwAAAAlwSFlzAAALEwAACxMBAJqcGAAAAXRQTFRF//////39/6+v/2dn/7Oz//7+/9zc/x8f/wAA/yUl/+Li/9/f/yQk/yoq/+Tk/7u7/3h4/7+/+vr65+fn5eXl+/v77+/v5OTk8vLy9PT01tbWx8fH0NDQ6+vr4eHhZmZmWVlZZ2dn4+PjnZ2dV1dXWFhYqqqqzMzMc3NzUVFRS0tLTk5OZGRkqamp9vb23d3dVFRURUVFVVVV4ODgkpKSRERERkZGWlpaUFBQTU1NSEhIl5eXVlZWR0dHYmJitLS019fXysrKhoaGSkpKxMTEzc3Nfn5+g4ODfX19v7+/7Ozs2NjYUlJSnJyc3Nzc3t7ei4uL/v7+zs7OXFxc5ubm6urqnp6ecnJyjo6O/f39+Pj4wMDApqamU1NTZWVlgoKCdnZ2a2tr6enpioqKQkJCbW1t1dXVxcXFgYGBsrKyy8vLX19flpaW/Pz80dHR+fn5xsbGlZWV29vbSUlJwsLCm5ub8/Pzvr6+2tra9fX139/f7e3tX4KuCgAAAVZJREFUeJxjZCAAGOmngBEEfuNRwAZS8A2PAm7GP6yMn/AoYOViZHxPkSOFGBn/M71mEGNkYHwhCXLPYzQFciDBewzKjAhwCUWBPkjoLIMJI+Mn/v9MjH8ZWBivv0NRwMzC9h2o4C8nM0T/r3eSe7Aq4PksupuBQVL3w2+xc6+xKWAQPwsS9/z1mYNnG1YFXEdBfG/GV+/4z2JVILMZxPd7xPZHdiNWBfKM64H8oJvcsoxrsClg/aa5GsgPe/Bb7fol7N6UPmrDyHhK4qfaEuzhoHwWGFonRb4YMM7DqoBV9+I3K4aLHBqMs9CCmu3dr0dgb14PPWvyQnLLY9TIyjr/1/TVapAC6ykMDLlP1qNEt5Cz5Ke7X8TVJ8IUIAGwAu+HPP9+6whPYADGJoNNP6aColvqe3/4PF3OwFD64rLaKkwFZYxAr7WDWF4GDIytmArwATooAAA9VoEhkeDABAAAAABJRU5ErkJggg=="
          alt="JPDB"
        />
      </a>

      <a href={`https://jisho.org/search/${$ankiFields.Expression}`} target="_blank" rel="noopener">
        <img
          class="size-5 object-contain rounded-xs"
          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAAXNSR0IB2cksfwAAAAlwSFlzAAALEwAACxMBAJqcGAAAAFpQTFRFVtkm////+f73vPCpXdovWtort++j+P32u++osu2c9Pvx6vjl9Pvy9Pry2u/S5vTh4vLcSLYgR7Qfa79M6/bmc8JWR7QgU9Alf8pjfspiUs4kVc0pVM0nVtgmNSyDBQAAAH5JREFUeJxjZCAAGEcVwBXAFTEyMv5hYGVk/AUT+I+mgIGB/QcD5w8EF1MB5zcG7m/4FACFeL4SUMD7ZVQBDgV8MD7jJ7AC/n8wgU8QBYJwBYyMbxj42Rh/wwTeo6cHccYXDJKMz5CF0BKM9FMGmScMeBTIPgYhPAowwWBQAADBWTUhzGucIAAAAABJRU5ErkJggg=="
          alt="Jisho"
        />
      </a>
      <a
        href={(() => {
          const url = new URL("https://www.google.co.jp/search");
          url.searchParams.set("q", $ankiFields.Expression);
          return url.toString();
        })()}
        target="_blank"
        rel="noopener"
      >
        <img
          class="size-5 object-contain rounded-xs"
          src="data:image/x-icon;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAsSAAALEgHS3X78AAAE3ElEQVRYhc2XW2xUVRSGv30uU9rTMhUaCuVixQSMpLYmPIhYwAcTIyKFROI1KQmkxBgj8UEf5MEYiSYmPvhAfCASY02MUaFEHjSRQYtGNDAqIhKxQJVeodPLMJ2Zc/by4cz91tZ4+5Od2Wf2Xuv/z9lrr722EhFmiTagA9gEbCwz5wQQAg4D4Vl5FZGZWqeIhGXuCKdsK/qvNNgsIqG/QFyIUMrXnAR0iEjkbyBPI5LyWcSlpDgGOoG3S67XV71wshd+CMPwEAiAAShoXIy0tsL6dtS6u8qt+E7gUO4fhQI6gI+LzM6ehjf2w9AQJC1QgCi/KRMwQZmIYSLKRBYvwXj2KVTLmlIituEHaZGAZvzIDeZN/+BVOPwhTAX850QgS44CZWWaoBDTRgzbd77lfoxdTxYKGMffUZfA/35pHCoif+8F+Pxdvx/wSr1NPpSR/3z2HERvFM4KkrMMaYtOCvf2p8/A5W5ouAHz4+AkoDoJpguGB6QEpT6GAKJUVsstKzBe2QdOTSmpG1OcmSUIA62Z4eEeCD0BV+pgnoahOhhwwBCwVsL23bCuHZxaf340Cl9/g+5+H0YjcOvKSuRpfA+0KRFpA87kDX2xCgYHIWpDNOALmLLhju2w4/kscSGiUeTIMdTWzTORp3GnhR/5WYwdhUA/NBhQKzDtQZUHddvhkZcru3Mc1GMPz4Y4jQ4LP7dnETkK8wywACVgu2DUwQOvzcXxbLHJojD4pnuz/WoBF1j2KATyN0ga310p41pAkc0xCqEpqFhcr3JnbbSK7OJ9oAyUpcAEAsDSLWVfYXd3OQGFGVaxpx262vP/Ldi4KelCZk+LoWDeirICykKpbEs/l0CRABGd7aeMhNLGcxJTxk/xFxAN4uJpl6R4TIuLG79U0b+gEbxU06TSUqpVRlEMEGhGJy4zJRpLmVzXHtWRIzTUbSjpoOueNInK++35EQbGZ+THwi+jMjtB17bjXesDDKLaT7f9I+9Q37QPy6wvcrCnXeWQ+5ichu5v08IkM7725iLzEwZ+DZeB1G9lVAv9nseg1vziac7EJ/nk1z0zv04KB89EGXVjRO0pkkYCVyVJGgnWFsdyyCDnbAaw6zsYtldwUQtXtTCshUEx+HL0Mw5e2MuUO1mR/MBPf7A//DvjNcNMVI8QC0zhGR4PtZQM5MMlD6OJiRDHz91LRBTjYtAnDtd1DWPikAi0squ5i/sa1hO0nIynnoGLvHn+Ar0DMQKx5VhuNbZbg5MIYno2x3fXsTSYJyJzGEGJMizUt5fjVw8wLjaXJciEOEyKw5DXSJwASapI6lpqzflEkh6SDEJ8CYiJii3HdB0CroMdX0BXy0Je2lAUPzuBQ7kVUYiCtNx9oYuPhnoYkIV4YjGmb2JSGnBReFKFxsbVVSgE8Rz09BJQGuJNWLEmPMOlrXYZJ7fdXkh+gtQZlJsHOvHLpQweX/UWmxp3ABCXQHZAzEzXUG6mr6yJTN+1x3lw+SKObV5dSD6e4vJtZlOUnoqc5rmfX+e32AQxCSIYCCag0NryT01dhXjVSHIBtbKUF29bx9OrVxW6ggpFaRqdlCnLj42c4uhImN6x8/RPXwMUIgYKYb5Zz93BNrY0ruHBRS0E7apSLorK8v/8YvK/vZr9a5fTUjFQDv/I9fxPxUx0d1WRkbMAAAAASUVORK5CYII="
          alt="Google"
        />
      </a>
      <a
        href={(() => {
          const url = new URL("https://nadeshiko.co/search/sentence");
          url.searchParams.set("query", $ankiFields.Expression);
          return url.toString();
        })()}
        target="_blank"
        rel="noopener"
      >
        <img
          class="size-5 object-contain rounded-xs"
          src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAgICAgJCAkKCgkNDgwODRMREBARExwUFhQWFBwrGx8bGx8bKyYuJSMlLiZENS8vNUROQj5CTl9VVV93cXecnNEBCAgICAkICQoKCQ0ODA4NExEQEBETHBQWFBYUHCsbHxsbHxsrJi4lIyUuJkQ1Ly81RE5CPkJOX1VVX3dxd5yc0f/CABEIACAAIAMBIgACEQEDEQH/xAAwAAEAAgMBAAAAAAAAAAAAAAAHAwUBAgYEAQADAQEAAAAAAAAAAAAAAAAAAQIFBv/aAAwDAQACEAMQAAAA2mskXL7kq86px4cg0EUThdOK/Cv/xAAnEAACAQQBAgUFAAAAAAAAAAABAgMEBRESABQxBhAhQVETFSIyYv/aAAgBAQABPwDkFPPUyfTgiaR9S2q98L3PKikqqUxCeB4zIgdNhjKn38rFbxcLhHE8ReFfylAfQhedBbbMXrKWAplRG+XJUKT39eRpQXzpusjMjRxkqU2VHOBsTjt69lJ54mtVPbaxBA6COVcrFliyY9yTyphrWkp5qKvkpp4X2QhiFJ/vXBxwvaGsge410NZTLEVmqJipWTX9+eGXsc1ohktdKtPDIm7QKNGjJ+VHY8u3T/cak09U1REWykjEk4PsS3x5SwQzNE8sSu0edCwzrnvjPASpypIPyDg+X//EABwRAAIDAAMBAAAAAAAAAAAAAAEDAAIRBBJCof/aAAgBAgEBPwBSLMHbzsYg0BsDtfsTyCsYRojXltQDXMn/xAAiEQACAQQCAQUAAAAAAAAAAAABAgMABAUREjETITJBcYH/2gAIAQMBAT8AvspFaN4tcpSux1x/as8olw6wuhWUqT6e0/VZHEpeMJFfhJ8nsEVYYtbKWR1mZgw1rVf/2Q=="
          alt="Nadeshiko"
        />
      </a>
      <a
        href={(() => {
          const url = new URL("https://nyars.moe/dict/jpn/");
          url.searchParams.set("q", $ankiFields.Expression);
          return url.toString();
        })()}
        target="_blank"
        rel="noopener"
      >
        <img
          class="size-5 object-contain"
          src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%2269.000%20-19.000%20863.000%20863.000%22%20width%3D%2220%22%20height%3D%2220%22%3E%3Cpath%20fill%3D%22%23fff%22%20d%3D%22M401%2097q-43%200%20-78%20-22.5t-53%20-50.5l15%20-14q17%2013%2043.5%2023.5t60.5%2010.5q50%200%2099%20-10t90%20-23t68%20-23q18%20-7%2034%20-7q20%200%2032%2010t12%2023q0%208%20-7%2015t-18%2010q-29%208%20-69.5%2018t-83.5%2019t-81.5%2015t-63.5%206zM224%20509l-9%20-17q27%20-11%2049%20-20t44%20-19q12%20-5%2012.5%20-8t-8.5%20-11%20q-21%20-14%20-31.5%20-24.5t-10.5%20-22.5q0%20-21%2044%20-43q29%20-15%2060%20-26t65%20-21q6%20-1%200%20-8q-13%20-13%20-13%20-30q0%20-8%200.5%20-17t1.5%20-20q-51%2019%20-96.5%2038t-78.5%2036q-19%2010%20-33.5%2021.5t-32.5%2011.5q-8%200%20-24%20-4.5t-34%20-14.5t-30.5%20-28.5t-12.5%20-47.5q0%20-6%203%20-17t9%20-19l16%20-4q10%2033%2026.5%2048%20t34.5%2015q8%200%2035%20-8t65%20-20.5t79%20-25.5t77%20-24v-27q0%20-26%20-20%20-36l5%20-15q26%201%2049.5%2012t23.5%2038v11q61%20-19%20130.5%20-37t136.5%20-18q37%200%2075%2010.5t64%2032t26%2054.5q0%2025%20-20%2049t-56.5%2040t-84.5%2016q-55%200%20-96%20-21.5t-66%20-42.5l11%20-17q28%2013%2053.5%2023t73.5%2010q53%200%2081%20-20.5t28%20-40.5%20q0%20-28%20-27.5%20-44t-67.5%20-16q-43%200%20-115%2018t-149%2043q-1%2016%20-2.5%2031t-1.5%2024q0%2015%2015%2017.5t21%202.5q21%200%2030%208.5t9%2021.5v6q11%20-4%2024%20-4q24%200%2040%2012t16%2022q0%2012%20-22%2040q-10%2012%204%206q17%20-7%2034.5%20-11.5t32.5%20-4.5q48%200%2048%2044q0%2021%20-17%2048q-2%203%20-2%204.5t6%200.5q8%20-2%2016.5%20-3t15.5%20-1%20q33%200%2051.5%2017t18.5%2038q0%2026%20-30%2060q-9%209%20-10%2011t10%200q9%20-1%2017.5%20-1.5t17.5%20-0.5q40%200%2064.5%2022t24.5%2063q0%2052%20-53.5%2089.5t-145.5%2058t-207%2021.5l-4%20-18q63%20-9%20123%20-24t108%20-35t77%20-45.5t29%20-55.5q0%20-44%20-40%20-44q-18%200%20-35.5%208.5t-30.5%2019.5q-14%2011%20-27%2022.5t-26%2011.5%20q-15%200%20-23%20-7.5t-8%20-17.5q0%20-9%206.5%20-15.5t19.5%20-17.5q16%20-14%2035%20-33t33%20-40t14%20-39q0%20-21%20-29%20-21q-15%200%20-37%208q-27%2041%20-64.5%2085.5t-74.5%2081.5q-21%2022%20-46.5%2042t-49%2032.5t-38.5%2012.5t-25.5%20-8.5t-10.5%20-26.5t16.5%20-42.5t43.5%20-51.5q36%20-37%2087.5%20-74t110.5%20-62%20q12%20-18%2023%20-37.5t11%20-28.5q0%20-10%20-5.5%20-13t-15.5%20-3q-16%200%20-35.5%207.5t-37.5%2022.5q-29%2025%20-49%2044t-37%2041q-14%2018%20-28%2030t-27%2012q-28%200%20-28%20-26q0%20-12%208.5%20-19.5t30.5%20-26.5q18%20-14%2038.5%20-34t39%20-41t30.5%20-39t12%20-29q0%20-8%20-11%20-13.5t-22%20-5.5l2%20-4q-10%203%20-32%204q-19%201%20-49%206%20t-62%2012t-57%2016q-15%206%20-23%2013t-3%2012q9%206%2023%2012t41%2014q37%2010%2037%2040q0%2016%20-18.5%2019.5t-34.5%201.5q-11%20-1%20-35.5%203.5t-53.5%2012.5t-53%2017zM253%20844q-15%200%20-25.5%20-10t-18.5%20-23q-8%20-14%20-12%20-32t-4%20-36q0%20-35%2013%20-68t29%20-56q6%20-10%204.5%20-11.5t-11.5%203.5q-27%2013%20-54.5%2024.5t-42.5%2011.5%20q-22%200%20-36.5%20-18t-14.5%20-54l11%20-3q15%2021%2042%2021q15%200%2042%20-10t56%20-23t52%20-22.5t30%20-9.5q16%200%2027%208t11%2019q0%2010%20-11.5%2015.5t-21.5%2014.5t-27.5%2032t-32%2051t-14.5%2050q0%2032%2014%2014q10%20-11%2026.5%20-32.5t35.5%20-48t36%20-51.5l12%2011q-36%2063%20-62%20111.5t-25%2069.5q2%2019%20-5.5%2035.5t-22.5%2016.5z%20M443%20700q10%200%2022%20-10q55%20-43%2094%20-89t59%20-73q-46%2025%20-87%2057t-67%2064q-12%2014%20-20%2025.5t-8%2019.5q0%206%207%206z%22%2F%3E%3C%2Fsvg%3E"
          alt="НЯРС"
        />
      </a>
    </>
  );
}
