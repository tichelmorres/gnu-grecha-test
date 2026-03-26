const gnu     = img("gnu.png").att$("class", "gnu");
const gnuHard = img("gnuHard.gif").att$("class", "gnuHard");

let count = 0;
let hard  = false;
const r = router({
    "/": () => div(
        h1("Service"),
        div(a("Foo").att$("href", "#/foo")),
        div(a("Bar").att$("href", "#/bar")),
        div("Counter: " + count),
        div(hard ? gnuHard : gnu).onclick$(function () {
            count += 1;
            hard   = !hard;
            r.refresh();
        }),
    ),

    "/foo": () => div(
        h1("Foo"),
        p("fooooooooooooooooooooooooooooo"),
        div(a("Home").att$("href", "#")),
    ),

    "/bar": () => div(
        h1("Bar"),
        p("baaaaaaaaaaaaaaaaaaaaaaaaaaar"),
        div(a("Home").att$("href", "#"))
    )
});
entry.appendChild(r);
