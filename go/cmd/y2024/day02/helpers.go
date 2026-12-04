package day02

import (
	"math"
	"slices"

	"github.com/reedlauber/adventofcode/pkg/helpers"
)

func GetIsReportSafe(ints []int) (unsafe int) {
	// ints := helpers.GetInts(line, " ")

	unsafe = -1
	var reportIncreasing bool

	for i := 1; i < len(ints); i++ {
		l := ints[i]
		p := ints[i-1]
		diff := math.Abs(float64(l - p))

		increasing := l > p

		if (i == 1) {
			reportIncreasing = increasing
		} else if increasing != reportIncreasing {
			unsafe = i
			break
		}

		if diff < 1 || diff > 3 {
			unsafe = i
			break
		}
	}

	return unsafe
}

func GetIsDampenedReportSafe(line string) (unsafe int) {
	unsafe = GetIsReportSafe(helpers.GetInts(line, " "))

	if unsafe > -1 {
		ints := helpers.GetInts(line, " ")
		badRemoved := slices.Concat(ints[:unsafe], ints[unsafe+1:])
		unsafe = GetIsReportSafe(badRemoved)
	}

	return unsafe
}

func GetSafeReportsCount(data string) (count int) {
	lines := helpers.GetLines(data)

	for _, line := range lines {
		if GetIsReportSafe(helpers.GetInts(line, " ")) == -1 {
			count++
		}
	}

	return count
}

func GetSafeDampenedReportsCount(data string) (count int) {
	lines := helpers.GetLines(data)

	for _, line := range lines {
		if GetIsDampenedReportSafe(line) == -1 {
			count++
		}
	}

	return count
}
