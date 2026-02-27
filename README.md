We will build:

✅ React 19+
✅ React Router
✅ Two pages (Home + Counter)
✅ Timer (0 → 10)
✅ Pause when navigating away
✅ Resume when coming back
✅ Reset when completed
✅ Tailwind CSS
✅ Separate files
✅ Clean explanation
✅ Interview-style answers

🧠 Why This Works
✅ Pause on Navigation

When navigating away:

Counter component unmounts

Cleanup function runs

Interval cleared

State stays in App

When navigating back:

Counter mounts again

Starts from previous value.



🧠 Why Cleanup Function is Important?
return () => {
  clearInterval(intervalId);
};

If not cleared:

Multiple intervals run

State updates multiple times

Counter increases beyond limit

Memory leak

🎤 Interview Explanation (How I’d Speak)
❓ Why uplift state?

Because when navigating between routes, component unmounts.
If state was inside Counter, it would reset.
By lifting state to App, we preserve value.

❓ Why use functional update?
setCount(prev => prev + 1)

Because state updates are asynchronous.
Functional update guarantees latest state.

❓ What happens if cleanup is removed?

Multiple intervals accumulate.
State updates overlap.
Counter may skip numbers or exceed limit.

❓ Why dependency array has count?

Because we want to check when count reaches 10.
If it hits 10 → reset.

🔥 Edge Case Fixed

To prevent skipping 10 due to batching:

if (count >= 10)

Instead of:

if (count === 10)
💯 What This Shows

React Router knowledge

State lifting

Side effects

Cleanup handling

Functional state updates

Component lifecycle understanding

Proper interval management

🎯 Self Evaluation (Interview Style)

I would rate myself 9/10.
I implemented routing, state lifting, timer logic, cleanup, and handled edge cases.
I explained side effects and React lifecycle clearly.
One improvement could be adding start/pause button or custom hook for timer abstraction.