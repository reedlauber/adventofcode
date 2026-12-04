package day03

import (
	"regexp"
	"slices"
	"strconv"
	"strings"
)

func GetMuls(data string) (muls [][]int) {
	r := regexp.MustCompile(`mul\(([0-9]{1,3}),([0-9]{1,3})\)`)

	matches := r.FindAllString(data, -1)

	for _, match := range matches {
		submatches := r.FindStringSubmatch(match)
		if len(submatches) == 3 {
			n1, _ := strconv.Atoi(submatches[1])
			n2, _ := strconv.Atoi(submatches[2])
			muls = append(muls, []int{n1, n2})
		}
	}

	return muls
}

func GetConditionalMuls(data string) (muls [][]int) {
	doRe := regexp.MustCompile(`do\(\)`)
	dontRe := regexp.MustCompile(`don't\(\)`)
	r := regexp.MustCompile(`mul\(([0-9]{1,3}),([0-9]{1,3})\)`)

	doIndexs := doRe.FindAllStringIndex(data, -1)
	dontIndexs := dontRe.FindAllStringIndex(data, -1)

	matches := r.FindAllStringIndex(data, -1)

	// fmt.Println("Matches found:", len(matches), matches)

	doing := true

	for _, match := range matches {
		mStart := match[0]
		mEnd := match[1]
		matchStr := data[mStart+4:mEnd-1]
		submatches := strings.Split(matchStr, ",")

		closestDoIndex := -1
		for _, doIndex := range slices.Backward(doIndexs) {
			if (doIndex[1] > mStart) {
				continue
			}
			closestDoIndex = doIndex[1]
			break;
		}

		closestDontIndex := -1
		for _, dontIndex := range slices.Backward(dontIndexs) {
			if (dontIndex[1] > mStart) {
				continue
			}
			closestDontIndex = dontIndex[1]
			break;
		}

		// fmt.Println("Match:", match, matchStr, submatches, closestDoIndex, closestDontIndex)

		if closestDoIndex < closestDontIndex {
			doing = false
		} else {
			doing = true
		}

		if !doing {
			continue
		}

		if len(submatches) == 2 {
			n1, _ := strconv.Atoi(submatches[0])
			n2, _ := strconv.Atoi(submatches[1])
			muls = append(muls, []int{n1, n2})
		}
	}

	return muls
}

func GetMulsSum(muls [][]int) (sum int) {
	for _, mul := range muls {
		sum += mul[0] * mul[1]
	}

	return sum
}
