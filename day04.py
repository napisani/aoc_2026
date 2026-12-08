def found(all_lists):
    consistent = True
    first = all_lists[0]
    last = all_lists[-1]
    new_last = list(last)
    diff = len(first) - len(last)
    for x in range(0, diff):
        new_last.append("?")
    all_lists[-1] = new_last

    for seq in zip(*all_lists):
        s = set(seq)
        consistent &= len(s) == 1 or (len(s) == 2 and "?" in s)
    return consistent


def main():
    with open("./data/day04.txt") as f:
        pt2 = True

        lines = []
        if pt2:
            lines = ["".join([line.strip() for line in f.readlines() if line.strip()])]
        else:
            lines = [line.strip() for line in f.readlines() if line.strip()]

        total = 0
        for line in lines:
            length = len(line)
            found_at_divs = []
            for div in range(1, length + 1):
                indexes = [0]
                for x in range(1, (length // div) + 1):
                    indexes.append(x * div)

                indexes.append(len(line))
                all_lists = [
                    list(line[y:x]) for y, x in zip(indexes[:-1], indexes[1:]) if line[y:x]
                ]
                if found(all_lists):
                    total += div
                    break

        print(f"total:{total}")


if __name__ == "__main__":
    main()
