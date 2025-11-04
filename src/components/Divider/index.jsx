function Divider({ orientation = "horizontal", dashed = false, color = "#000", thickness = "1px",margin = "16px 0" }) {
    const style = {
        border: "none",
    margin,
    }

    if (orientation === "horizontal") {
        style.borderTop = `${thickness} ${dashed ? "dashed" : "solid"}${color}`;
    } else {
        style.borderLeft = `${thickness} ${dashed ? "dashed" : "solid"}${color}`;
        style.height = "100%";
        style.alignSelf = "stretch";
    }


    return <hr style={style} />
}

export default Divider;
<>
</>