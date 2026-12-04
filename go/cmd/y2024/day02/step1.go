package day02

import (
	"fmt"
	// "slices"

	"github.com/spf13/cobra"

	"github.com/reedlauber/adventofcode/pkg/helpers"
)

var Step1Cmd = &cobra.Command{
  Use:   "step1",
  Short: "Runs AoC solutions for 2024, day 2, step 1",
  Run: func(c *cobra.Command, args []string) {
    data := helpers.GetData(c, SampleData, RealData)
    count := GetSafeReportsCount(data)

		fmt.Println("2024, Day 2, Step 1")
    fmt.Println(count)
  },
}
