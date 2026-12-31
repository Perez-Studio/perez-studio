import { images } from "~/content/images";

// The picture on Home's About card: a design canvas on the left, an editor on
// the right, and the character waving between them. Its colors are part of the drawing, so they aren't tokens.
export function DesignAndCode() {
  return (
    <>
      <span className="art-half art-design">
        <svg className="art-canvas" viewBox="0 0 273 370" aria-hidden="true">
          <defs>
            <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#c3c3cc" />
            </pattern>
          </defs>
          <rect width="273" height="370" fill="url(#dots)" />
          <circle cx="172" cy="150" r="62" fill="#ff9500" />
          <rect x="24" y="150" width="110" height="110" rx="26" fill="#ec4899" />
          <path
            d="M104 300L160 206L216 300Z"
            fill="#35ccd3"
            stroke="#35ccd3"
            strokeWidth="12"
            strokeLinejoin="round"
          />
          <rect
            x="24"
            y="150"
            width="110"
            height="110"
            fill="none"
            stroke="#2f7bf0"
            strokeWidth="2"
          />
          <rect
            x="20"
            y="146"
            width="8"
            height="8"
            rx="1.5"
            fill="#fff"
            stroke="#2f7bf0"
            strokeWidth="2"
          />
          <rect
            x="75"
            y="146"
            width="8"
            height="8"
            rx="1.5"
            fill="#fff"
            stroke="#2f7bf0"
            strokeWidth="2"
          />
          <rect
            x="130"
            y="146"
            width="8"
            height="8"
            rx="1.5"
            fill="#fff"
            stroke="#2f7bf0"
            strokeWidth="2"
          />
          <rect
            x="20"
            y="201"
            width="8"
            height="8"
            rx="1.5"
            fill="#fff"
            stroke="#2f7bf0"
            strokeWidth="2"
          />
          <rect
            x="130"
            y="201"
            width="8"
            height="8"
            rx="1.5"
            fill="#fff"
            stroke="#2f7bf0"
            strokeWidth="2"
          />
          <rect
            x="20"
            y="256"
            width="8"
            height="8"
            rx="1.5"
            fill="#fff"
            stroke="#2f7bf0"
            strokeWidth="2"
          />
          <rect
            x="75"
            y="256"
            width="8"
            height="8"
            rx="1.5"
            fill="#fff"
            stroke="#2f7bf0"
            strokeWidth="2"
          />
          <rect
            x="130"
            y="256"
            width="8"
            height="8"
            rx="1.5"
            fill="#fff"
            stroke="#2f7bf0"
            strokeWidth="2"
          />
          <g transform="translate(24 312)">
            <circle cx="13" cy="13" r="12" fill="#ec4899" stroke="#fff" strokeWidth="2" />
            <circle cx="45" cy="13" r="12" fill="#ff9500" stroke="#fff" strokeWidth="2" />
            <circle cx="77" cy="13" r="12" fill="#35ccd3" stroke="#fff" strokeWidth="2" />
            <circle cx="109" cy="13" r="12" fill="#4f8df0" stroke="#fff" strokeWidth="2" />
            <circle cx="141" cy="13" r="12" fill="#5b21b6" stroke="#fff" strokeWidth="2" />
          </g>
        </svg>
      </span>
      <span className="art-half art-editor">
        <svg className="art-code" viewBox="0 0 273 370" aria-hidden="true">
          <g
            fill="#e8e8ec"
            fontFamily="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace"
            fontSize="14"
          >
            <text x="26" y="98">
              <tspan fill="#ff7ab2">{"struct "}</tspan>
              <tspan fill="#5dd8ff">{"Kevin"}</tspan>
              {": "}
              <tspan fill="#5dd8ff">{"View"}</tspan>
              {" {"}
            </text>
            <text x="43" y="122.5">
              <tspan fill="#ff7ab2">{"let "}</tspan>
              {"half = "}
              <tspan fill="#ff8170">{'"design"'}</tspan>
            </text>
            <text x="43" y="147">
              <tspan fill="#ff7ab2">{"let "}</tspan>
              {"rest = "}
              <tspan fill="#ff8170">{'"code"'}</tspan>
            </text>
            <text x="43" y="171.5">
              <tspan fill="#ff7ab2">{"var "}</tspan>
              {"body: "}
              <tspan fill="#ff7ab2">{"some "}</tspan>
              <tspan fill="#5dd8ff">{"View"}</tspan>
              {" {"}
            </text>
            <text x="60" y="196">
              <tspan fill="#5dd8ff">{"HStack"}</tspan>
              {" {"}
            </text>
            <text x="77" y="220.5">
              <tspan fill="#67e0b8">{"Design"}</tspan>
              {"()"}
            </text>
            <text x="77" y="245">
              <tspan fill="#67e0b8">{"Engineering"}</tspan>
              {"()"}
            </text>
            <text x="60" y="269.5">
              {"}"}
            </text>
            <text x="60" y="294">
              {"."}
              <tspan fill="#67e0b8">{"finished"}</tspan>
              {"()"}
            </text>
            <text x="43" y="318.5">
              {"}"}
            </text>
            <text x="26" y="343">
              {"}"}
            </text>
          </g>
        </svg>
      </span>
      <img
        className="art-person"
        src={images.characterHello.src}
        srcSet={images.characterHello.srcSet}
        sizes="260px"
        width={images.characterHello.width}
        height={images.characterHello.height}
        alt=""
        loading="lazy"
      />
    </>
  );
}
