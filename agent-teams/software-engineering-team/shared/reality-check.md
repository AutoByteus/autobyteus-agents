# Reality Check

Use common sense, from the user's side: would this really happen? Answer in
writing before you build a test case, report a failure, accept a finding, or
change a design because of one:

**Who does this whole sequence, in this order, and why?**

1. Name who starts it: a person, or something that happens by itself in normal
   use, such as a lost network or a timer. An attacker counts when the product
   promises protection against him.
2. Give the reason for the whole sequence. For an event, say when it happens in
   normal use. These are not reasons: "each step is ordinary", "the code allows
   it", "the damage is serious".
3. Only when there is a reason, compare the timing: what does the test hold,
   delay or script, and how long does that take in real use? Measure it, or
   cite a measurement.

| Answer | What to do |
| --- | --- |
| A real reason, and timing that real use produces | Go on. |
| No reason, or timing that real use never produces | Drop it: no test case, no failure, no finding, no design change, however serious the damage looks. |
| You cannot tell | Look in the requirements and at how the product is used. Still no reason: drop it and say so in your report. |

A finding about the structure of the code, such as duplicated logic, needs no
reality check.

A true observation made on the way, such as a request sent twice, is noted in
your report. It is not a case until a sequence with a reason makes it matter.

## Examples

| Sequence | Who, and why | Result |
| --- | --- | --- |
| A user picks the dark theme on his phone and at once picks the blue theme on his laptop, while the test holds the phone's request open. | Nobody. He picked dark because he wants dark. | Drop |
| A user picks the dark theme on his phone in the morning and the blue theme on his laptop in the evening. | One user who changed his mind. | Go on |
| One user opens the same page in two tabs and saves in both at the same moment. | Nobody. | Drop |
| Two colleagues edit the same shared list at the same time. | Two people; the list is shared so that they can. | Go on |
| The network drops just after a user taps Save on a train, and he taps Save again. | He sees no answer and wants his change saved. | Go on |
